var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, } from 'typeorm';
let Product = class Product {
    id;
    name;
    defaultPrice;
    unitOfMeasureId;
    unitOfMeasure;
    userId;
    user;
    createdAt;
    updatedAt;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Product.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Product.prototype, "name", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], Product.prototype, "defaultPrice", void 0);
__decorate([
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], Product.prototype, "unitOfMeasureId", void 0);
__decorate([
    ManyToOne('UnitOfMeasure', 'products', {
        nullable: false,
        onDelete: 'RESTRICT',
    }),
    JoinColumn({ name: 'unitOfMeasureId' }),
    __metadata("design:type", Object)
], Product.prototype, "unitOfMeasure", void 0);
__decorate([
    Column({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], Product.prototype, "userId", void 0);
__decorate([
    ManyToOne('User', 'products', {
        nullable: true,
        onDelete: 'RESTRICT',
    }),
    JoinColumn({ name: 'userId' }),
    __metadata("design:type", Object)
], Product.prototype, "user", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Product.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Date)
], Product.prototype, "updatedAt", void 0);
Product = __decorate([
    Entity()
], Product);
export { Product };
//# sourceMappingURL=product.entity.js.map