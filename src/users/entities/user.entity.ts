import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    username: string;

    @Column()
    names: string;

    @Column()
    lastnames: string;

    @Column({ type: 'int' })
    age: number;

    @Column({ type: 'varchar', length: 10 })
    gender: string;

    @Column()
    password: string;

    @Column({ unique: true })
    email: string;

    @Column({ type: 'bytea', nullable: true })
    avatar: Buffer;

    @Column({ type: 'boolean', default: true })
    first_login: boolean;
}
