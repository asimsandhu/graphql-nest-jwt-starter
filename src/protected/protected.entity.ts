import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class ProtectedData {
  @Field()
  message: string;

  @Field()
  timestamp: Date;

  @Field()
  userId: string;
}
