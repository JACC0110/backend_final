import {
    Controller, Get, Post, Body, Param, Put, Delete, ConflictException, InternalServerErrorException
} from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CreateUserDto } from '../dtos/create-user.dto';
import { HttpStatus, UnauthorizedException } from '@nestjs/common';
import { LoginUserDto } from '../dtos/login-user.dto';
import { ChangePasswordDto } from '../dtos/change-password.dto';



@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    findAll() {
        return this.usersService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: number) {
        return this.usersService.findById(id);
    }

    @Post()
    async create(@Body() data: CreateUserDto) {
        try {
            const newUser = await this.usersService.create(data);
            return {
                success: true,
                message: 'Usuario registrado correctamente',
                user: {
                    id: newUser.id,
                    username: newUser.username,
                    email: newUser.email,
                    names: newUser.names,
                    lastnames: newUser.lastnames,
                },
            };
        } catch (error) {
            if (error.code === '23505') {
                throw new ConflictException('El nombre de usuario o correo ya existe');
            }
            throw new InternalServerErrorException('Error al registrar usuario');
        }
    }

    @Post('login')
    async login(@Body() loginDto: LoginUserDto) {
        console.log('BODY RECIBIDO:', loginDto);

        const { username, password } = loginDto;
        return this.usersService.login(username, password);
    }
    @Put(':id')
    update(@Param('id') id: number, @Body() data: Partial<CreateUserDto>) {
        return this.usersService.update(id, data);
    }

    @Delete(':id')
    delete(@Param('id') id: number) {
        return this.usersService.delete(id);
    }

    @Put(':id/password')
    async changePassword(@Param('id') id: number, @Body() data: ChangePasswordDto) {
        const updatedUser = await this.usersService.update(id, data);
        if (!updatedUser) {
            return { success: false, message: 'Usuario no encontrado' };
        }
        return {
            success: true,
            message: 'Contraseña actualizada correctamente',
            user: updatedUser,
        };
    }

    @Put(':id/avatar')
    updateAvatar(@Param('id') id: number, @Body() body: { avatar: string }) {
        return this.usersService.updateAvatar(id, body.avatar);
    }
}
