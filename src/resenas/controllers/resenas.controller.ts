import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ResenasService } from '../services/resenas.service';
import { CreateResenaDto } from '../dtos/create-resena.dto';

@Controller('resenas')
export class ResenasController {
  constructor(private readonly resenasService: ResenasService) { }

  @Post()
  create(@Body() data: CreateResenaDto) {
    return this.resenasService.create(data);
  }

  @Get('destino/:id_destino')
  findByDestino(@Param('id_destino') id_destino: number) {
    return this.resenasService.findByDestino(id_destino);
  }
}
