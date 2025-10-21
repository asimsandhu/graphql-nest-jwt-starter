import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { v4 as uuidv4 } from 'uuid';
import { RefreshTokenResponse } from './auth.entity';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  
  // In-memory user storage for demo purposes
  // In production, replace with database
  private users = new Map<string, any>();

  constructor(private jwtService: JwtService) {}

  async signIn(userInfo: any): Promise<any> {
    try {
      const user = this.users.get(userInfo.email);
      
      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      const isPasswordValid = await bcrypt.compare(userInfo.password, user.password);
      if (!isPasswordValid) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const { password, ...result } = user;
      const payload = { 
        sub: user.userId, 
        email: user.email, 
        role: user.role || 'user' 
      };

      return {
        statusCode: 200,
        message: 'User logged in successfully',
        user: result,
        access_token: await this.jwtService.signAsync(payload, {
          expiresIn: '1d',
        }),
        refresh_token: await this.jwtService.signAsync(payload, {
          expiresIn: '7d',
        }),
      };
    } catch (ex) {
      if (ex instanceof UnauthorizedException) {
        return { statusCode: 401, message: ex.message };
      }
      this.logger.error('Sign in error:', ex);
      return { statusCode: 500, message: 'Internal server error' };
    }
  }

  async register(userInfo: any): Promise<any> {
    try {
      // Check if user already exists
      if (this.users.has(userInfo.email)) {
        return { statusCode: 400, message: 'User already exists' };
      }

      userInfo.userId = uuidv4();
      const salt = await bcrypt.genSalt(10);
      userInfo.password = await bcrypt.hash(userInfo.password, salt);
      userInfo.role = 'user'; // Default role

      // Store user
      this.users.set(userInfo.email, userInfo);

      const { password, ...result } = userInfo;
      const payload = { 
        sub: userInfo.userId, 
        email: userInfo.email, 
        role: userInfo.role 
      };

      return {
        statusCode: 200,
        message: 'User registered successfully',
        access_token: await this.jwtService.signAsync(payload, {
          expiresIn: '1d',
        }),
        refresh_token: await this.jwtService.signAsync(payload, {
          expiresIn: '7d',
        }),
        user: result,
      };
    } catch (ex) {
      this.logger.error('Registration error:', ex);
      return { statusCode: 500, message: 'Internal server error' };
    }
  }

  async refreshToken(token: string): Promise<RefreshTokenResponse | string> {
    try {
      const payload = await this.jwtService.verifyAsync(token);
      const newPayload = {
        sub: payload.sub,
        email: payload.email,
        role: payload.role || 'user',
      };

      return {
        statusCode: 200,
        message: 'Token refreshed successfully',
        access_token: await this.jwtService.signAsync(newPayload, {
          expiresIn: '1d',
        }),
        refresh_token: await this.jwtService.signAsync(newPayload, {
          expiresIn: '7d',
        }),
      };
    } catch (ex) {
      this.logger.warn('Token refresh error:', ex.message);
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async validateUser(email: string, password: string): Promise<any> {
    const user = this.users.get(email);
    if (user && await bcrypt.compare(password, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }
}
