import { Module } from '@nestjs/common';
import { HealthModule } from './modules/health/health.module';
import { ConfigModule } from './shared/infrastructure/config/config.module';

@Module({
  imports: [ConfigModule, HealthModule],
})
export class AppModule {}
