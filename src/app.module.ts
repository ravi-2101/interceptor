import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { JobsModule } from './jobs/jobs.module';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { LoggerInterceptors } from './jobs/interceptors/logger.interceptor';
import {ConfigModule}  from "@nestjs/config"
import { JobModule } from './job/job.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [JobsModule,JobModule, UsersModule, ConfigModule.forRoot({
    cache : true,
    load : [],
    expandVariables : true,
    isGlobal : true
  })],
  controllers: [AppController],
  providers: [AppService,
    {provide : APP_INTERCEPTOR, useClass : LoggerInterceptors}
  ],
})
export class AppModule {}
