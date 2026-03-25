import {
	IsDecimal,
	IsEmail,
	IsEnum,
	IsInt,
	IsOptional,
	IsString,
	MaxLength,
	Min,
	MinLength,
} from 'class-validator';
import { UserStatus } from '../entities/user.entity';

export class CreateUserDto {
	@IsString()
	@MaxLength(100)
	nombre!: string;

	@IsString()
	@MaxLength(100)
	apellido!: string;

	@IsString()
	@MaxLength(15)
	cedula!: string;

	@IsEmail()
	@MaxLength(100)
	correo!: string;

	@IsString()
	@MinLength(8)
	password!: string;

	@IsString()
	@MaxLength(20)
	telefono!: string;

	@IsOptional()
	@IsEnum(UserStatus)
	status?: UserStatus;

	@IsOptional()
	@IsDecimal()
	ventasTotales?: string;

	@IsOptional()
	@IsInt()
	@Min(1)
	idRol?: number;
}
