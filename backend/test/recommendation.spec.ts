import { RecommendationService } from '../apps/recommendation-service/src/recommendation.service';
import { RecommendationController } from '../apps/recommendation-service/src/recommendation.controller';
import { ConfigService } from '@nestjs/config';
import { OracleRecommendationRepository } from '../apps/recommendation-service/src/oracle-recommendation.repository';
describe('provisional recommendations',()=>{
 const service=new RecommendationService();
 it('uses explicit area associations without inventing scores',()=>{const result=service.list({type:'researchers',researchAreaId:'artificial-intelligence'});expect(result.data.map(x=>x.entity.id)).toEqual(['umar-khan','takreem-haider']);expect(result.data[0].explanation).toContain('explicit association');expect(result).not.toHaveProperty('score');});
 it('deduplicates universities and respects pagination',()=>{const all=service.list({type:'universities',researchAreaId:'engineering',limit:1});expect(all.pagination.total).toBe(2);expect(all.data).toHaveLength(1);});
 it('does not invent publication classifications',()=>{expect(service.list({type:'publications',researchAreaId:'artificial-intelligence'}).data).toEqual([]);});
 it('returns missing area and never falls back in oracle mode',async()=>{expect(()=>service.list({type:'researchers',researchAreaId:'absent'})).toThrow();const oracle={list:jest.fn().mockRejectedValue(new Error('Oracle unavailable'))};const mockSpy=jest.spyOn(service,'list');const ctrl=new RecommendationController(service,new ConfigService({DATA_MODE:'oracle'}),oracle as unknown as OracleRecommendationRepository);await expect(ctrl.list({type:'researchers',researchAreaId:'1'})).rejects.toThrow('Oracle unavailable');expect(mockSpy).not.toHaveBeenCalled();mockSpy.mockRestore();});
});
