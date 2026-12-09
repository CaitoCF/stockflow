import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module.js';
import { UserModule } from './user/user.module.js';
import { OrderModule } from './order/order.module.js';
import { OrderItemModule } from './order-item/order-item.module.js';
import { ProductModule } from './product/product.module.js';
import { UnitOfMeasureModule } from './unit-of-measure/unit-of-measure.module.js';
import { ClientModule } from './client/client.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      synchronize: false,
    }),
    AuthModule,
    UserModule,
    OrderModule,
    OrderItemModule,
    ProductModule,
    UnitOfMeasureModule,
    ClientModule,
  ],
})
export class AppModule {}
