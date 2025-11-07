import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Resena } from 'src/resenas/entities/resena.entity';

@Entity('destinos_turisticos')
export class Destino {
  @PrimaryGeneratedColumn()
  id_destino: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'bytea', nullable: true })
  imagen: Buffer;

  @Column({ type: 'double precision', nullable: true })
  latitud: number;

  @Column({ type: 'double precision', nullable: true })
  longitud: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  puntuacion: number;

  @OneToMany(() => Resena, (resena) => resena.destino)
  resenas: Resena[];
}
