import { Transform, Type } from 'class-transformer';
import { IsDateString, IsEnum, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { OrderStatus } from '../../common/enums/order-status.enum.js';

export class CreateOrderDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsOptional()
  @MaxLength(255)
  note?: string;

  @IsDateString()
  orderDate?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  clientId!: number;

  @IsEnum(OrderStatus)
  @IsOptional()
  status?: OrderStatus;
}
