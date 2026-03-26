import { IsEnum, IsInt, IsString, MaxLength, Min } from 'class-validator';
import { TransmisionTipo } from '../entities/carro.entity';

export class CreateCarroDto {
	@IsString()
	@MaxLength(20)
	marca!: string;

	@IsString()
	@MaxLength(30)
	modelo!: string;

	@IsInt()
	@Min(1900)
	anio!: number;

	@IsInt()
	@Min(1)
	cilindrada!: number;

	@IsInt()
	@Min(1)
	hp!: number;

	@IsInt()
	@Min(1)
	vmax!: number;

	@IsEnum(TransmisionTipo)
	transmision!: TransmisionTipo;

	@IsString()
	@MaxLength(20)
	frenos!: string;

	@IsString()
	@MaxLength(20)
	chasis!: string;

	@IsString()
	descripcion!: string;

	@IsInt()
	@Min(1)
	price!: number;
}
