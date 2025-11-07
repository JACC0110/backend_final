import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Destino } from '../../destinos/entities/destino.entity';

@Entity('resenas')
export class Resena {
  @PrimaryGeneratedColumn()
  id_resena: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_usuario' })
  usuario: User;

  @ManyToOne(() => Destino, (destino) => destino.resenas, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_destino' })
  destino: Destino;

  @Column({ type: 'text' })
  comentario: string;

  @Column({ type: 'int', default: 1 })
  calificacion: number;
}
