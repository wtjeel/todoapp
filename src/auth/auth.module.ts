import { forwardRef, Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Auth } from './auth.entity';
import { RegisterModule } from 'src/register/register.module';
import { JwtAuthGuard } from './guards/auth.guard';

@Module({
  imports: [TypeOrmModule.forFeature([Auth]), forwardRef(() => RegisterModule)],
  providers: [AuthService, JwtAuthGuard],
  controllers: [AuthController],
  exports: [AuthService, JwtAuthGuard],
})
export class AuthModule {}
