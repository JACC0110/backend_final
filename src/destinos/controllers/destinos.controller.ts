import { Controller, Get, Post, Param, Body, Delete } from '@nestjs/common';
import { DestinosService } from '../services/destinos.service';
import { CreateDestinoDto } from '../dtos/create-destino.dto';

@Controller('destinos')
export class DestinosController {
  constructor(private readonly destinosService: DestinosService) { }

  @Get()
  findAll() {
    return this.destinosService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: number) {
    return this.destinosService.findById(id);
  }

  @Post()
  create(@Body() data: CreateDestinoDto) {
    return this.destinosService.create(data);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.destinosService.delete(id);
  }
}
