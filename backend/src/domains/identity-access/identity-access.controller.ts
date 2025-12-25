import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { IdentityAccessService } from './identity-access.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';

@Controller('identity-access')
export class IdentityAccessController {
  constructor(private readonly identityAccessService: IdentityAccessService) {}

  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    const user = await this.identityAccessService.register(createUserDto);
    await this.identityAccessService.publishUserRegisteredEvent(user);
    return { message: 'User registered successfully', user };
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const result = await this.identityAccessService.login(loginDto);
    const user = await this.identityAccessService.findOne(result.access_token.split('.')[1]); // Placeholder
    await this.identityAccessService.publishUserLoggedInEvent(user);
    return result;
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }

  @UseGuards(JwtAuthGuard)
  @Get('users')
  async findAll() {
    return this.identityAccessService.findAll();
  }
}
