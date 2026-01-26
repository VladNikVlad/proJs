import { Module } from '@nestjs/common';
import { UsersModule } from './users/module';
import { ProductModule } from './product/product.module';

@Module({
  imports: [UsersModule, ProductModule],
})
export class AppModule {}
