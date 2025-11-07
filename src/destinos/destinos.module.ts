import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Destino } from './entities/destino.entity';
import { Resena } from '../resenas/entities/resena.entity';
import { DestinosController } from './controllers/destinos.controller';
import { DestinosService } from './services/destinos.service';

@Module({
  imports: [TypeOrmModule.forFeature([Destino, Resena])],
  controllers: [DestinosController],
  providers: [DestinosService],
})
export class DestinosModule { }
