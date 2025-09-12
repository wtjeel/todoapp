import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Register } from './register.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class RegisterService {
  constructor(
    @InjectRepository(Register)
    private registerRepository: Repository<Register>,
  ) {}

  async create(data: Partial<Register>) {
    const { email, password } = data;

    if (!email || !password) {
      throw new BadRequestException('All fields are required');
    }

    const existingUser = await this.registerRepository.findOne({
      where: { email },
    });
    if (existingUser) {
      throw new BadRequestException('This email is already registered');
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = this.registerRepository.create({
      email,
      password: hashedPassword,
    });

    await this.registerRepository.save(user);
    return { email };
  }

  async findOne(email: string) {
    return this.registerRepository.findOne({ where: { email } });
  }
}
