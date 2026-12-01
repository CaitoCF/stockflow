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
let Client = class Client {
    id;
    name;
    email;
    phone;
    user;
    userId;
    orders;
    createdAt;
    updatedAt;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Client.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Client.prototype, "name", void 0);
__decorate([
    Column({ type: 'varchar', length: 150, nullable: true }),
    __metadata("design:type", Object)
], Client.prototype, "email", void 0);
__decorate([
    Column({ type: 'varchar', length: 11, nullable: true }),
    __metadata("design:type", Object)
], Client.prototype, "phone", void 0);
__decorate([
    ManyToOne('User', 'clients', {
        nullable: false,
        onDelete: 'RESTRICT',
    }),
    JoinColumn({ name: 'userId' }),
    __metadata("design:type", Object)
], Client.prototype, "user", void 0);
__decorate([
    RelationId((client) => client.user),
    __metadata("design:type", Number)
], Client.prototype, "userId", void 0);
__decorate([
    OneToMany('Order', 'client'),
    __metadata("design:type", Object)
], Client.prototype, "orders", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Client.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Date)
], Client.prototype, "updatedAt", void 0);
Client = __decorate([
    Entity()
], Client);
export { Client };
//# sourceMappingURL=client.entity.js.map