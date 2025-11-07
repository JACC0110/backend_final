import { IsNotEmpty, IsOptional, IsNumber } from 'class-validator';

export class CreateDestinoDto {
  @IsNotEmpty()
  nombre: string;

  @IsOptional()
  descripcion?: string;

  @IsOptional()
  imagen?: string;

  @IsOptional()
  @IsNumber()
  latitud?: number;

  @IsOptional()
  @IsNumber()
  longitud?: number;
}

