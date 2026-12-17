import { Module } from '@nestjs/common';
import { HealthModule } from './modules/health/health.module';
import { ProductsModule } from './modules/products/products.module';
import { ConfigModule } from './shared/infrastructure/config/config.module';

@Module({
  imports: [ConfigModule, HealthModule, ProductsModule],
})
export class AppModule {}
