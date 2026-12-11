import { describe,it,expect } from "vitest";
import { catalogParams, scholarFilterLabels } from "./catalogQuery";
describe("catalog API queries",()=>{
 it("maps page, filters and stable sort",()=>expect(catalogParams('researchers',{q:' robotics ',page:'2',pageSize:'4',sort:'citations','university:air':'true',citationsMin:'5'})).toEqual({page:2,limit:4,sortBy:'citations',sortOrder:'desc',q:'robotics',universityIds:'air',citationsMin:'5'}));
 it("maps missing publication years explicitly",()=>expect(catalogParams('publications',{yearMin:'2020',includeUnknownYear:'true'})).toMatchObject({yearFrom:'2020',includeUnknownYear:'true',sortBy:'year'}));
 it("does not silently ignore unsupported interest filters",()=>expect(()=>catalogParams('researchAreas',{area:'my-selected-interests-2'})).toThrow());
 it("leaves the default researcher catalogue unfiltered with no active chips",()=>{
   expect(catalogParams('researchers',{})).toEqual({page:1,limit:10,sortBy:'hIndex',sortOrder:'desc'});
   expect(scholarFilterLabels({})).toEqual([]);
 });
 it("shows only the filters that are applied and preserves explicit zeroes",()=>{
   const filters={'university:1':'true','university:2':'false','status:Senior':'false','status:Expert':'true',hIndexMin:'0',hIndexMax:'80',citationsMax:'0',hasCitations:'false'};
   expect(catalogParams('researchers',filters)).toEqual({page:1,limit:10,sortBy:'hIndex',sortOrder:'desc',universityIds:'1',statuses:'Expert',hIndexMin:'0',hIndexMax:'80',citationsMax:'0'});
   expect(scholarFilterLabels(filters)).toEqual(['Status: Expert','Universities: 1 selected','H-index: 0–80','Citations ≤ 0']);
 });
});
