var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, RelationId, UpdateDateColumn, } from 'typeorm';
let Order = class Order {
    id;
    note;
    userId;
    user;
    items;
    clientId;
    client;
    createdAt;
    updatedAt;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Order.prototype, "id", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Order.prototype, "note", void 0);
__decorate([
    Column({ type: 'integer' }),
    __metadata("design:type", Number)
], Order.prototype, "userId", void 0);
__decorate([
    ManyToOne('User', 'orders', {
        nullable: false,
        onDelete: 'RESTRICT',
    }),
    JoinColumn({ name: 'userId' }),
    __metadata("design:type", Object)
], Order.prototype, "user", void 0);
__decorate([
    OneToMany('OrderItem', 'order'),
    __metadata("design:type", Object)
], Order.prototype, "items", void 0);
__decorate([
    RelationId((order) => order.client),
    __metadata("design:type", Number)
], Order.prototype, "clientId", void 0);
__decorate([
    ManyToOne('Client', 'orders', {
        nullable: false,
        onDelete: 'RESTRICT',
    }),
    JoinColumn({ name: 'clientId' }),
    __metadata("design:type", Object)
], Order.prototype, "client", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Order.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Date)
], Order.prototype, "updatedAt", void 0);
Order = __decorate([
    Entity()
], Order);
export { Order };
//# sourceMappingURL=order.entity.js.map