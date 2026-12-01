import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserModule } from './user/user.module.js';
import { OrderModule } from './order/order.module.js';
import { OrderItemModule } from './order-item/order-item.module.js';
import { ProductModule } from './product/product.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UnitOfMeasureModule } from './unit-of-measure/unit-of-measure.module.js';
import { ClientModule } from './client/client.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'database.sqlite',
      autoLoadEntities: true,
      synchronize: true,
    }),
    UserModule,
    OrderModule,
    OrderItemModule,
    ProductModule,
    UnitOfMeasureModule,
    ClientModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
