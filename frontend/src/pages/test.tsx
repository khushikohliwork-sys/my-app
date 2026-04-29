import {
  Controller,
  Post,
  Body,
  Get,
  Param,
} from '@nestjs/common';
// decorators provided
import { AuthService } from './auth.service';     //importing file of service
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,   //here authservice became an object which will be used in the entire file or anywhere
  ) {}

  // POST /auth/login
  @Post('login')       //login function is called with its route 
  login(@Body() body: LoginDto) {
    return this.authService.login(body);   
  }

  // POST /auth/register
  @Post('register')           //register function 
  register(@Body() body: RegisterDto) {
    return this.authService.register(body);
  }
//since service has all the logics
  // GET /auth/profile/5
  @Get('profile/:id')                        // to get user profile
  getProfile(@Param('id') id: string) {
    return {
      message: 'User profile fetched',
      userId: id,
    };
  }
}