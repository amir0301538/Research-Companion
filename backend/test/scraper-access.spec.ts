import 'reflect-metadata';
import { GUARDS_METADATA } from '@nestjs/common/constants';
import { ForbiddenException } from '@nestjs/common';
import { ScraperController, ScraperWorker } from '../apps/api-gateway/src/scraper.controller';
import { AuthenticationGuard, AdminGuard, AuthenticatedRequest } from '../apps/api-gateway/src/auth.guard';

describe('website scraper permissions',()=>{
 const request=jest.fn().mockResolvedValue({ok:true});
 const controller=new ScraperController({request} as unknown as ScraperWorker);
 const user={principal:{id:'scholar:1',role:'USER'}} as AuthenticatedRequest;
 const admin={principal:{id:'admin:1',role:'ADMIN'}} as AuthenticatedRequest;
 const body={url:'https://scholar.google.com/citations?user=abcdefghijkl',format:'CSV',confirm:true};
 beforeEach(()=>request.mockClear());
 it('requires authenticated sessions, and admin authentication for preview',()=>{
  expect(Reflect.getMetadata(GUARDS_METADATA,ScraperController)).toContain(AuthenticationGuard);
  expect(Reflect.getMetadata(GUARDS_METADATA,ScraperController.prototype.preview)).toContain(AdminGuard);
 });
 it('blocks user import/delete/refresh before calling the worker',()=>{
  for(const operation of ['database','delete','refresh'])expect(()=>controller.start(user,{...body,operation})).toThrow(ForbiddenException);
  expect(request).not.toHaveBeenCalled();
 });
 it('allows regular collection without opening manual browser',async()=>{
  await controller.start(user,{...body,operation:'scrape',manual:true});
  expect(request).toHaveBeenCalledWith(user,'/start',expect.objectContaining({operation:'scrape',manual:false}));
 });
 it('passes confirmed admin database operation to the private worker',async()=>{
  await controller.start(admin,{...body,operation:'database'});
  expect(request).toHaveBeenCalledWith(admin,'/start',expect.objectContaining({operation:'database',confirm:true}));
 });
});
