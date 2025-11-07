import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial } from 'typeorm';
import { Destino } from '../entities/destino.entity';
import { CreateDestinoDto } from '../dtos/create-destino.dto';
import { Resena } from '../../resenas/entities/resena.entity';

@Injectable()
export class DestinosService {
  constructor(
    @InjectRepository(Destino) private destinosRepo: Repository<Destino>,
    @InjectRepository(Resena) private resenasRepo: Repository<Resena>,
  ) { }

  async findAll() {
    const destinos = await this.destinosRepo.find({
      select: ['id_destino', 'nombre', 'descripcion', 'imagen'],
    });

    return destinos.map((d) => ({
      id_destino: d.id_destino,
      nombre: d.nombre,
      descripcion: d.descripcion,
      imagen: d.imagen ? d.imagen.toString('base64') : null,
    }));
  }

  async findById(id: number) {
    const destino = await this.destinosRepo.findOne({
      where: { id_destino: id },
      relations: ['resenas'],
    });

    if (!destino) throw new NotFoundException('Destino no encontrado');

    return {
      ...destino,
      imagen: destino.imagen ? destino.imagen.toString('base64') : null,
    };
  }

  async create(data: CreateDestinoDto) {
    const payload: DeepPartial<Destino> = {
      nombre: data.nombre,
      descripcion: data.descripcion,
      latitud: data.latitud,
      longitud: data.longitud,
      imagen: data.imagen ? Buffer.from(data.imagen, 'base64') : undefined,
    };

    const destino = this.destinosRepo.create(payload);
    return await this.destinosRepo.save(destino);
  }

  async delete(id: number) {
    const destino = await this.destinosRepo.findOneBy({ id_destino: id });
    if (!destino) throw new NotFoundException('Destino no encontrado');

    await this.destinosRepo.remove(destino);
    return { success: true, message: 'Destino eliminado correctamente' };
  }
}
