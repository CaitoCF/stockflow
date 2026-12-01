var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderItem } from './entities/order-item.entity.js';
import { Order } from '../order/entities/order.entity.js';
import { Product } from '../product/entities/product.entity.js';
import { OrderItemController } from './order-item.controller.js';
import { OrderItemService } from './order-item.service.js';
let OrderItemModule = class OrderItemModule {
};
OrderItemModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([OrderItem, Order, Product])],
        controllers: [OrderItemController],
        providers: [OrderItemService],
        exports: [OrderItemService],
    })
], OrderItemModule);
export { OrderItemModule };
//# sourceMappingURL=order-item.module.js.map