import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { registerDto } from './dto/register.dto';
import { AuthService } from './auth.service';
import { loginDto } from './dto/login-dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register')
  register(@Body() body: registerDto) {
    try {
      const { userName, email, password } = body;
      console.log(userName, email, password);

      if (!userName || !email || !password) {
        throw new BadRequestException('Invalid credentials');
      }

      if (password.length < 6) {
        throw new BadRequestException(
          'Password must be at least 8 characters long',
        );
      }

      if (userName.length < 3) {
        throw new BadRequestException(
          'Username must be at least 3 characters long',
        );
      }
      return this.authService.register(userName, email, password);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Post('login')
  login(@Body() body: loginDto) {
    const { email, password } = body;

    return this.authService.login(email, password);
  }
}
