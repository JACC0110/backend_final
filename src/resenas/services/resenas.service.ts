import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Resena } from '../entities/resena.entity';
import { CreateResenaDto } from '../dtos/create-resena.dto';
import { Destino } from '../../destinos/entities/destino.entity';

@Injectable()
export class ResenasService {
  constructor(
    @InjectRepository(Resena) private resenasRepo: Repository<Resena>,
    @InjectRepository(Destino) private destinosRepo: Repository<Destino>,
  ) { }

  async create(data: CreateResenaDto) {
    const resena = this.resenasRepo.create({
      comentario: data.comentario,
      calificacion: data.calificacion,
      usuario: { id: data.id_usuario },
      destino: { id_destino: data.id_destino },
    });

    const nuevaResena = await this.resenasRepo.save(resena);

    const promedio = await this.resenasRepo
      .createQueryBuilder('r')
      .select('AVG(r.calificacion)', 'avg')
      .where('r.id_destino = :id', { id: data.id_destino })
      .getRawOne();

    await this.destinosRepo.update(data.id_destino, {
      puntuacion: parseFloat(parseFloat(promedio.avg).toFixed(2)),
    });

    return {
      success: true,
      message: 'Reseña registrada y puntuación actualizada',
      resena: nuevaResena,
    };
  }

  async findByDestino(id_destino: number) {
    const resenas = await this.resenasRepo.find({
      where: { destino: { id_destino } },
      relations: ['usuario'],
    });

    return resenas.map((r) => ({
      id_resena: r.id_resena,
      comentario: r.comentario,
      calificacion: r.calificacion,
      usuario: {
        id: r.usuario.id,
        username: r.usuario.username,
      },
    }));
  }
}
