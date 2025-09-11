import { Body, Controller, Post } from '@nestjs/common';
import { RegisterService } from './register.service';
import { Register } from './register.entity';

@Controller('register')
export class RegisterController {
  constructor(private registerService: RegisterService) {}

  @Post()
  create(@Body() body: Partial<Register>) {
    return this.registerService.create(body);
  }
}
