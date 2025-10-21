import { Query, Resolver, Context } from '@nestjs/graphql';
import { ProtectedData } from './protected.entity';
import { Roles } from '../authorization/permissions/roles/roles.decorator';
import { Role } from '../authorization/permissions/roles/role.enum';

@Resolver(() => ProtectedData)
export class ProtectedResolver {
  @Query(() => ProtectedData, { name: 'protectedData' })
  @Roles(Role.USER, Role.ADMIN, Role.MODERATOR)
  async getProtectedData(@Context() context: any): Promise<ProtectedData> {
    const user = context.req.user;
    
    return {
      message: `Hello ${user.email}, this is protected data!`,
      timestamp: new Date(),
      userId: user.sub,
    };
  }

  @Query(() => ProtectedData, { name: 'adminOnlyData' })
  @Roles(Role.ADMIN)
  async getAdminOnlyData(@Context() context: any): Promise<ProtectedData> {
    const user = context.req.user;
    
    return {
      message: `Hello Admin ${user.email}, this is admin-only data!`,
      timestamp: new Date(),
      userId: user.sub,
    };
  }
}
