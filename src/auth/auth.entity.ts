import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Field()
  userId: string;

  @Field()
  email: string;

  @Field()
  firstName: string;

  @Field()
  lastName: string;

  @Field({ nullable: true })
  role?: string;
}

@ObjectType()
export class AuthResponse {
  @Field(() => Int)
  statusCode: number;

  @Field()
  message: string;

  @Field({ nullable: true })
  access_token: string;

  @Field({ nullable: true })
  refresh_token: string;

  @Field(() => User, { nullable: true })
  user: User;
}

@ObjectType()
export class RefreshTokenResponse {
  @Field(() => Int)
  statusCode: number;

  @Field()
  message: string;

  @Field({ nullable: true })
  access_token: string;

  @Field({ nullable: true })
  refresh_token: string;
}
