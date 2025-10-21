import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private jwtService: JwtService) {}
  
  use(req: Request, res: Response, next: NextFunction) {
    // Skip middleware for login and register operations
    const isLoginOrRegister =
      req.body?.query?.includes('login') ||
      req.body?.query?.includes('register') ||
      req.body?.query?.includes('refreshToken') ||
      req.body?.query?.includes('IntrospectionQuery');

    if (isLoginOrRegister) {
      return next();
    }

    const authHeader = req.headers.authorization;
    if (!authHeader) {
      throw new UnauthorizedException('Authorization header missing');
    }
    if (!authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Invalid authorization header format');
    }

    const token = authHeader.split(' ')[1];
    try {
      const decoded = this.jwtService.verify(token);
      req['user'] = decoded;
      next();
    } catch (err) {
      console.error('Token verification error:', err);
      throw new UnauthorizedException('Invalid token');
    }
  }
}
