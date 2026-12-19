import { Controller, UsePipes, ValidationPipe } from '@nestjs/common';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';
import { SearchQuery, CatalogRequest, DetailRequest, PHASE2, RelatedRequest, RelatedPageRequest } from '@app/contracts';
import { CatalogService } from './catalog.service';
import { ConfigService } from '@nestjs/config';
import { OracleCatalogRepository } from './oracle-catalog.repository';
const pipe = new ValidationPipe({transform:true,whitelist:true,forbidNonWhitelisted:true,exceptionFactory:()=>new RpcException({code:'BAD_REQUEST',message:'Invalid request'})});
@Controller() @UsePipes(pipe)
export class CatalogController {
 constructor(private readonly service:CatalogService,private readonly config:ConfigService,private readonly oracle:OracleCatalogRepository) {}
 @MessagePattern(PHASE2.catalog) list(@Payload() q:CatalogRequest){return this.config.get('DATA_MODE')==='oracle'?this.oracle.list(q):this.service.list(q);}
 @MessagePattern(PHASE2.detail) detail(@Payload() q:DetailRequest){return this.config.get('DATA_MODE')==='oracle'?this.oracle.detail(q):this.service.detail(q);}
 @MessagePattern(PHASE2.related) async related(@Payload() q:RelatedRequest){
  if (this.config.get('DATA_MODE') !== 'oracle') return this.service.related(q);
  return (await this.oracle.relatedPage({ ...q, limit: 100 })).data;
 }
 @MessagePattern(PHASE2.relatedPage) relatedPage(@Payload() q:RelatedPageRequest){if(this.config.get('DATA_MODE')==='oracle')return this.oracle.relatedPage(q);const records=this.service.related(q);const page=q.page||1,limit=q.limit||20,total=records.length;return {data:records.slice((page-1)*limit,page*limit),pagination:{page,limit,total,totalPages:Math.ceil(total/limit)},source:'mock'};}
 @MessagePattern(PHASE2.search) search(@Payload() q:SearchQuery){return this.config.get('DATA_MODE')==='oracle'?this.oracle.search(q):this.service.search(q);}
}
