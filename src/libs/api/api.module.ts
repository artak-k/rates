import { HttpModule } from '@nestjs/axios';
import { DynamicModule } from '@nestjs/common';
import { ApiService } from './api.service';

export class ApiModule {
  public static register(): DynamicModule {
    return {
      module: ApiModule,
      imports: [HttpModule.register({})],
      providers: [ApiService],
      exports: [ApiService],
    };
  }
}
