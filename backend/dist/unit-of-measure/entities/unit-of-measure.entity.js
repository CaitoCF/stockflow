var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
let UnitOfMeasure = class UnitOfMeasure {
    id;
    code;
    name;
    symbol;
    userId;
    user;
    isActive;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], UnitOfMeasure.prototype, "id", void 0);
__decorate([
    Column({ unique: true, length: 20 }),
    __metadata("design:type", String)
], UnitOfMeasure.prototype, "code", void 0);
__decorate([
    Column({ length: 80 }),
    __metadata("design:type", String)
], UnitOfMeasure.prototype, "name", void 0);
__decorate([
    Column({ length: 10 }),
    __metadata("design:type", String)
], UnitOfMeasure.prototype, "symbol", void 0);
__decorate([
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], UnitOfMeasure.prototype, "userId", void 0);
__decorate([
    ManyToOne('User', 'unitsOfMeasure', {
        nullable: true,
        onDelete: 'RESTRICT',
    }),
    JoinColumn({ name: 'userId' }),
    __metadata("design:type", Object)
], UnitOfMeasure.prototype, "user", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], UnitOfMeasure.prototype, "isActive", void 0);
UnitOfMeasure = __decorate([
    Entity('units_of_measure')
], UnitOfMeasure);
export { UnitOfMeasure };
//# sourceMappingURL=unit-of-measure.entity.js.map