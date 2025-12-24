import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { WinstonLoggerService } from '../../common/logger/logger.service';

@Injectable()
export class IdentityAccessService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,
    private logger: WinstonLoggerService,
  ) {}

  async register(createUserDto: CreateUserDto): Promise<User> {
    const { email, password, ...userData } = createUserDto;
    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new this.userModel({
      ...userData,
      email,
      password: hashedPassword,
    });
    return user.save();
  }

  async login(loginDto: LoginDto): Promise<{ access_token: string }> {
    const { email, password } = loginDto;
    const user = await this.userModel.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      this.logger.warn(`Failed login attempt for email: ${email}`);
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { email: user.email, sub: user._id, roles: user.roles };
    this.logger.log(`User logged in: ${email} with roles: ${user.roles.join(', ')}`);
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }

  async findOne(id: string): Promise<User> {
    return this.userModel.findById(id).exec();
  }

  // Event publisher placeholders
  async publishUserRegisteredEvent(user: User): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('User registered event:', user);
  }

  async publishUserLoggedInEvent(user: User): Promise<void> {
    // Placeholder for Redis/RabbitMQ event publishing
    console.log('User logged in event:', user);
  }
}
