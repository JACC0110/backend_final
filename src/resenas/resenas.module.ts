import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Resena } from './entities/resena.entity';
import { ResenasService } from './services/resenas.service';
import { ResenasController } from './controllers/resenas.controller';
import { Destino } from 'src/destinos/entities/destino.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Resena, Destino])],
  controllers: [ResenasController],
  providers: [ResenasService],
})
export class ResenasModule { }
