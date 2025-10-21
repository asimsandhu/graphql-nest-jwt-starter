import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { User } from './user.entity';
import { CreateUserInput, UpdateUserInput } from './dto/user.inputs';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);
  
  // In-memory user storage for demo purposes
  // In production, replace with database
  private users = new Map<string, User>();

  async create(createUserInput: CreateUserInput): Promise<User> {
    const user: User = {
      userId: uuidv4(),
      email: createUserInput.email,
      firstName: createUserInput.firstName,
      lastName: createUserInput.lastName,
      role: createUserInput.role || 'user',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.users.set(user.userId, user);
    this.logger.log(`User created: ${user.userId}`);
    return user;
  }

  async findAll(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async findOne(userId: string): Promise<User> {
    const user = this.users.get(userId);
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | undefined> {
    const users = Array.from(this.users.values());
    return users.find(user => user.email === email);
  }

  async update(userId: string, updateUserInput: UpdateUserInput): Promise<User> {
    const user = await this.findOne(userId);
    
    const updatedUser = {
      ...user,
      ...updateUserInput,
      updatedAt: new Date(),
    };

    this.users.set(userId, updatedUser);
    this.logger.log(`User updated: ${userId}`);
    return updatedUser;
  }

  async remove(userId: string): Promise<boolean> {
    const user = await this.findOne(userId);
    this.users.delete(userId);
    this.logger.log(`User deleted: ${userId}`);
    return true;
  }
}
