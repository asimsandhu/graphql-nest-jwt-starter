import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { CreateUserInput, UpdateUserInput } from './dto/user.inputs';
import { Roles } from '../authorization/permissions/roles/roles.decorator';
import { Role } from '../authorization/permissions/roles/role.enum';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Mutation(() => User)
  @Roles(Role.ADMIN)
  async createUser(@Args('createUserInput') createUserInput: CreateUserInput): Promise<User> {
    return this.usersService.create(createUserInput);
  }

  @Query(() => [User], { name: 'users' })
  @Roles(Role.ADMIN, Role.MODERATOR)
  async findAll(): Promise<User[]> {
    return this.usersService.findAll();
  }

  @Query(() => User, { name: 'user' })
  @Roles(Role.ADMIN, Role.MODERATOR, Role.USER)
  async findOne(@Args('userId') userId: string): Promise<User> {
    return this.usersService.findOne(userId);
  }

  @Mutation(() => User)
  @Roles(Role.ADMIN)
  async updateUser(
    @Args('userId') userId: string,
    @Args('updateUserInput') updateUserInput: UpdateUserInput,
  ): Promise<User> {
    return this.usersService.update(userId, updateUserInput);
  }

  @Mutation(() => Boolean)
  @Roles(Role.ADMIN)
  async removeUser(@Args('userId') userId: string): Promise<boolean> {
    return this.usersService.remove(userId);
  }
}
