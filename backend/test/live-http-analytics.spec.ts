import 'reflect-metadata';
import { Test } from '@nestjs/testing';
import { ValidationPipe } from '@nestjs/common';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { AnalyticsController } from '../apps/analytics-service/src/analytics.controller';
import { AnalyticsService } from '../apps/analytics-service/src/analytics.service';
import { OracleAnalyticsRepository } from '../apps/analytics-service/src/oracle-analytics.repository';
import { Phase2Controller } from '../apps/api-gateway/src/phase2.controller';
import { AnalyticsClient } from '../apps/api-gateway/src/analytics-client.service';
import { AcademicClient } from '../apps/api-gateway/src/academic-client.service';
import request from 'supertest';
import { createServer } from 'node:net';
it('serves area activity via real gateway HTTP and analytics TCP, with live rows', async()=>{
 const mockDb={query:jest.fn().mockResolvedValue([{ID:'12',NAME:'AI',YEAR:2025,COUNT:17}])};
 const repo=new OracleAnalyticsRepository(mockDb as any);
 const config=new ConfigService({DATA_MODE:'oracle',MICROSERVICE_TIMEOUT_MS:3000});
 const module=await Test.createTestingModule({controllers:[AnalyticsController],providers:[{provide:AnalyticsService,useValue:{}},{provide:ConfigService,useValue:config},{provide:OracleAnalyticsRepository,useValue:repo}]}).compile();
 const probe=createServer();await new Promise<void>(resolve=>probe.listen(0,'127.0.0.1',resolve));const address=probe.address();if(!address||typeof address==='string')throw new Error('Missing port');const port=address.port;await new Promise<void>((resolve,reject)=>probe.close(err=>err?reject(err):resolve()));
 const svc=module.createNestMicroservice({transport:Transport.TCP,options:{host:'127.0.0.1',port}} as any);await svc.listen();
 const client=ClientProxyFactory.create({transport:Transport.TCP,options:{host:'127.0.0.1',port}});
 const gateway=await Test.createTestingModule({controllers:[Phase2Controller],providers:[{provide:AcademicClient,useValue:{}},{provide:AnalyticsClient,useValue:new AnalyticsClient(client,config)}]}).compile();
 const app=gateway.createNestApplication();app.setGlobalPrefix('api/v1');app.useGlobalPipes(new ValidationPipe({transform:true,whitelist:true,forbidNonWhitelisted:true}));await app.init();
 try{
 const home=await request(app.getHttpServer()).get('/api/v1/analytics/area-activity');
 expect(home.status).toBe(200);
 const filtered=await request(app.getHttpServer()).get('/api/v1/analytics/area-activity?yearFrom=2021&yearTo=2026');
 expect(filtered.status).toBe(200);expect(filtered.body.data[0]).toMatchObject({name:'AI',count:17});
 }finally{await client.close();await app.close();await svc.close();}
});
