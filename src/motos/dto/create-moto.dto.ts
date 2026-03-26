import { IsEnum, IsInt, IsNumber, IsString, MaxLength, Min } from 'class-validator';
import { TransmisionTipo } from '../entities/moto.entity';

export class CreateMotoDto {
	@IsString()
	@MaxLength(20)
	brand!: string;

	@IsString()
	@MaxLength(30)
	model!: string;

	@IsInt()
	@Min(1900)
	year!: number;

	@IsInt()
	@Min(1)
	displacement!: number;

	@IsInt()
	@Min(1)
	hp!: number;

	@IsInt()
	@Min(1)
	vmax!: number;

	@IsEnum(TransmisionTipo)
	transmission!: TransmisionTipo;

	@IsString()
	@MaxLength(50)
	brakes!: string;

	@IsString()
	@MaxLength(50)
	chassis!: string;

	@IsNumber({ maxDecimalPlaces: 2 })
	@Min(0)
	price!: number;

	@IsString()
	description!: string;
}
