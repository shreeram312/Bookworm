// src/auth/strategies/jwt.strategy.ts
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { Injectable } from '@nestjs/common';
import { Request } from 'express';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly configService: ConfigService) {
    super({
      // Tell Passport where to find the JWT
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => req?.cookies?.auth_token, //  read from cookie named 'jwt'
      ]),
      secretOrKey: configService.get<string>('JWT_SECRET'), // Same as you used to sign the token
    });
  }

  //  What happens if JWT is valid
  async validate(payload: any) {
    // payload = { sub: userId, email: userEmail }
    return {
      id: payload.userId,
      email: payload.email,
      userName: payload.userName,
    };
  }
}
