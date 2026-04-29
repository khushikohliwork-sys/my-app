import { Controller, Post, Body, Session, Req ,UseGuards, Get} from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service';
import { SessionGuard } from './session.guard';
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

@Post('register')
register(@Body() body: any) {
  console.log('REGISTER BODY:', body);

  const { email, password } = body;

  return this.authService.register(email, password);
}

  @Post('login')
  async login(@Body() body: any, @Session() session: any) {
    console.log('LOGIN BODY:', body);

    const { email, password } = body || {};

    if (!email || !password) {
      return { message: 'Email and password are required' };
    }

    const user = await this.authService.login(email, password);

    session.user = user;

  return {
    message: 'Login successful',
    user: {
      email,
    },
  };
}

  @UseGuards(SessionGuard)
@Get('profile')
getProfile(@Session() session: any) {
  return {
    message: 'You are logged in',
    user: session.user,
  };
}
}