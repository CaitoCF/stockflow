var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { OrderService } from './order.service.js';
import { OrderController } from './order.controller.js';
import { Order } from './entities/order.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from '../client/entities/client.entity.js';
import { User } from '../user/entities/user.entity.js';
let OrderModule = class OrderModule {
};
OrderModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([Order, Client, User])],
        controllers: [OrderController],
        providers: [OrderService],
    })
], OrderModule);
export { OrderModule };
//# sourceMappingURL=order.module.js.map