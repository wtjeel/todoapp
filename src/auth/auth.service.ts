import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Auth } from './auth.entity';
import * as bcrypt from 'bcrypt';
import { RegisterService } from 'src/register/register.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Auth) public authRepository: Repository<Auth>,
    @Inject(forwardRef(() => RegisterService))
    private readonly registerService: RegisterService,
    private readonly jwtService: JwtService,
  ) {}

  async login(body: Partial<Auth>) {
    const { email, password } = body;

    if (!email) {
      throw new BadRequestException('Email is required');
    }
    if (!password) {
      throw new BadRequestException('Password is required');
    }

    const registerUser = await this.registerService.findOne(email);
    if (!registerUser) {
      throw new NotFoundException('User is not found');
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      registerUser.password,
    );

    if (!isPasswordValid) {
      throw new BadRequestException('Password is invalid');
    }

    const payload = { sub: registerUser.id, email: registerUser.email };
    const token = await this.jwtService.signAsync(payload);

    return { email, password, accessToken: token };
  }
}
