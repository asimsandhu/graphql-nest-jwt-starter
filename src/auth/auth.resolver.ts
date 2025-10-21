import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { CreateUserInput, LoginUserInput } from './dto/auth.inputs';
import { AuthResponse, RefreshTokenResponse } from './auth.entity';

@Resolver('auth')
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => AuthResponse, { name: 'register' })
  async register(@Args('userInfo') userInfo: CreateUserInput) {
    return this.authService.register(userInfo);
  }

  @Query(() => AuthResponse, { name: 'login' })
  async login(@Args('userInfo') userInfo: LoginUserInput) {
    return this.authService.signIn(userInfo);
  }

  @Mutation(() => RefreshTokenResponse, { name: 'refreshToken' })
  async refreshToken(@Args('refreshToken') refreshToken: string) {
    return this.authService.refreshToken(refreshToken);
  }
}
