var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
let AppModule = class AppModule {
};
AppModule = __decorate([
    Module({
        imports: [
            ConfigModule.forRoot({
                isGlobal: true,
            }),
            TypeOrmModule.forRoot({
                type: 'better-sqlite3',
                database: 'database.sqlite',
                autoLoadEntities: true,
                synchronize: true,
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
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map