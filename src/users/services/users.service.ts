import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserDto } from '../dtos/create-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User) private userRepository: Repository<User>,
    ) { }

    async findAll(): Promise<User[]> {
        return this.userRepository.find();
    }

    async findById(id: number) {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) return null;

        return {
            id: user.id,
            username: user.username,
            names: user.names,
            lastnames: user.lastnames,
            email: user.email,
            avatar: user.avatar ? user.avatar.toString('base64') : null,
            first_login: user.first_login,
        };
    }

    async create(data: CreateUserDto): Promise<User> {
        const newUser = this.userRepository.create({
            ...data,
            first_login: true,
        });
        return this.userRepository.save(newUser);
    }

    async update(id: number, data: Partial<User>): Promise<any> {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) return null;

        if (data.password) {
            user.password = data.password;
        }

        await this.userRepository.save(user);

        return {
            id: user.id,
            username: user.username,
            names: user.names,
            lastnames: user.lastnames,
            email: user.email,
            avatar: user.avatar ? user.avatar.toString('base64') : null,
        };
    }

    async delete(id: number): Promise<void> {
        await this.userRepository.delete(id);
    }

    async login(username: string, password: string) {
        const user = await this.userRepository.findOne({
            where: { username },
        });

        if (!user) {
            throw new UnauthorizedException('Usuario no encontrado');
        }

        if (user.password !== password) {
            throw new UnauthorizedException('Contraseña incorrecta');
        }

        return {
            success: true,
            message: 'Login exitoso',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                names: user.names,
                lastnames: user.lastnames,
                avatar: user.avatar ? user.avatar.toString('base64') : null,
                first_login: user.first_login,
            },
        };
    }

    async updateAvatar(id: number, avatarBase64: string) {
        const buffer = Buffer.from(avatarBase64, 'base64');
        await this.userRepository.update(id, {
            avatar: buffer,
            first_login: false,
        });
        return this.findById(id);
    }
}
