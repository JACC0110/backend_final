import { IsEmail, IsNotEmpty, MinLength, IsIn, IsInt, Min } from 'class-validator';

export class CreateUserDto {
    @IsNotEmpty()
    username: string;

    @IsNotEmpty()
    names: string;

    @IsNotEmpty()
    lastnames: string;

    @IsInt()
    @Min(18)
    age: number;

    @IsIn(['Masculino', 'Femenino'])
    gender: string;

    @MinLength(6)
    password: string;

    @IsEmail()
    email: string;
}
