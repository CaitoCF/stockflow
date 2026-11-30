import { Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateProductDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @MaxLength(120)
  name: string;

  @IsNumber()
  @IsOptional()
  defaultPrice?: number;

  @IsNumber()
  @IsOptional()
  unitOfMeasureId?: number;

  @IsNumber()
  // @IsNotEmpty({ message: 'O usuário é obrigatório' })
  @IsOptional()
  userId?: number;
}
