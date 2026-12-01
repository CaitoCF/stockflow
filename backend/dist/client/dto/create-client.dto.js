var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Transform, Type } from 'class-transformer';
import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min, } from 'class-validator';
export class CreateClientDto {
    name;
    email;
    phone;
    userId;
}
__decorate([
    Transform(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    IsString(),
    IsNotEmpty({ message: 'O nome é obrigatório.' }),
    MaxLength(120),
    __metadata("design:type", String)
], CreateClientDto.prototype, "name", void 0);
__decorate([
    Transform(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() : value),
    IsEmail({}, { message: 'E-mail inválido.' }),
    IsOptional(),
    MaxLength(150),
    __metadata("design:type", String)
], CreateClientDto.prototype, "email", void 0);
__decorate([
    Transform(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    IsString(),
    IsOptional(),
    MaxLength(20),
    __metadata("design:type", String)
], CreateClientDto.prototype, "phone", void 0);
__decorate([
    Type(() => Number),
    IsInt(),
    Min(1),
    IsNotEmpty({ message: 'O usuário é obrigatório.' }),
    __metadata("design:type", Number)
], CreateClientDto.prototype, "userId", void 0);
//# sourceMappingURL=create-client.dto.js.map