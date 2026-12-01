var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, ParseFloatPipe, Query, BadRequestException, } from '@nestjs/common';
import { OrderItemService } from './order-item.service.js';
import { CreateOrderItemDto } from './dto/create-order-item.dto.js';
import { UpdateOrderItemDto } from './dto/update-order-item.dto.js';
let OrderItemController = class OrderItemController {
    orderItemService;
    constructor(orderItemService) {
        this.orderItemService = orderItemService;
    }
    create(orderId, createOrderItemDto) {
        return this.orderItemService.create(orderId, createOrderItemDto);
    }
    findAll(quantity, unitPrice, subtotal, productId, orderId, expirationDate) {
        if (expirationDate) {
            const date = new Date(`${expirationDate}T00:00:00.000Z`);
            if (Number.isNaN(date.getTime()) ||
                date.toISOString().slice(0, 10) !== expirationDate) {
                throw new BadRequestException('Data de validade inválida. Utilize YYYY-MM-DD.');
            }
        }
        return this.orderItemService.findAll(quantity, unitPrice, subtotal, productId, orderId, expirationDate);
    }
    findOne(id) {
        return this.orderItemService.findOne(id);
    }
    update(id, updateOrderItemDto) {
        return this.orderItemService.update(id, updateOrderItemDto);
    }
    remove(id) {
        return this.orderItemService.remove(id);
    }
};
__decorate([
    Post(':orderId'),
    __param(0, Param('orderId', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, CreateOrderItemDto]),
    __metadata("design:returntype", void 0)
], OrderItemController.prototype, "create", null);
__decorate([
    Get(),
    __param(0, Query('quantity', new ParseFloatPipe({ optional: true }))),
    __param(1, Query('unitPrice', new ParseFloatPipe({ optional: true }))),
    __param(2, Query('subtotal', new ParseFloatPipe({ optional: true }))),
    __param(3, Query('productId', new ParseIntPipe({ optional: true }))),
    __param(4, Query('orderId', new ParseIntPipe({ optional: true }))),
    __param(5, Query('expirationDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Number, Number, Number, String]),
    __metadata("design:returntype", void 0)
], OrderItemController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], OrderItemController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateOrderItemDto]),
    __metadata("design:returntype", void 0)
], OrderItemController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], OrderItemController.prototype, "remove", null);
OrderItemController = __decorate([
    Controller('order-item'),
    __metadata("design:paramtypes", [OrderItemService])
], OrderItemController);
export { OrderItemController };
//# sourceMappingURL=order-item.controller.js.map