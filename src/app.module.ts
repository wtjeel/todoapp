import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { TaskModule } from './task/task.module';
import { ConfigModule } from '@nestjs/config';
import { RegisterModule } from './register/register.module';
import * as path from 'path';

const envFilePath = path.resolve('.env');
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: envFilePath,
      ignoreEnvFile: process.env.READ_LOCAL_ENV !== 'true',
      load: [],
    }),
    DatabaseModule,
    TaskModule,
    RegisterModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
