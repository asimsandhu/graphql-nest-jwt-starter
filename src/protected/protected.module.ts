import { Module } from '@nestjs/common';
import { ProtectedResolver } from './protected.resolver';

@Module({
  providers: [ProtectedResolver],
})
export class ProtectedModule {}
