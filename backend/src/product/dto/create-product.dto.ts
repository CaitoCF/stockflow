import { Transform, Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateProductDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @MaxLength(120)
  name: string;

  @IsNumber()
  @IsOptional()
  defaultPrice?: number;

  @Transform(({ value }) =>
    value === "" ? null : value == null ? value : Number(value),
  )
  @IsOptional()
  @IsInt()
  @Min(1)
  unitOfMeasureId?: number | null;
}