import { IsNotEmpty, IsInt, Max, Min } from 'class-validator';

export class CreateResenaDto {
  @IsInt()
  id_usuario: number;

  @IsInt()
  id_destino: number;

  @IsNotEmpty()
  comentario: string;

  @IsInt()
  @Min(1)
  @Max(5)
  calificacion: number;
}
