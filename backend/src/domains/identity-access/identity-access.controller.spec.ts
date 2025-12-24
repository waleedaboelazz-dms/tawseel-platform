import { Test, TestingModule } from '@nestjs/testing';
import { IdentityAccessController } from './identity-access.controller';
import { IdentityAccessService } from './identity-access.service';

describe('IdentityAccessController', () => {
  let controller: IdentityAccessController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IdentityAccessController],
      providers: [IdentityAccessService],
    }).compile();

    controller = module.get<IdentityAccessController>(IdentityAccessController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
