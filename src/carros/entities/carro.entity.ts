import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum TransmisionTipo {
	Sincronico = 'Sincr\u00f3nico',
	Automatico = 'Autom\u00e1tico',
	CVT = 'CVT',
	DCT = 'DCT',
	AMT = 'AMT',
}

@Entity('carros')
export class Carro {
	@PrimaryGeneratedColumn({ name: 'idCarro' })
	idCarro!: number;

	@Column({ name: 'marca', length: 20 })
	marca!: string;

	@Column({ name: 'modelo', length: 30 })
	modelo!: string;

	@Column({ name: 'anio', type: 'year' })
	anio!: number;

	@Column({ name: 'cilindrada', type: 'int' })
	cilindrada!: number;

	@Column({ name: 'hp', type: 'int' })
	hp!: number;

	@Column({ name: 'vmax', type: 'int' })
	vmax!: number;

	@Column({
		name: 'transmision',
		type: 'enum',
		enum: TransmisionTipo,
	})
	transmision!: TransmisionTipo;

	@Column({ name: 'frenos', length: 20 })
	frenos!: string;

	@Column({ name: 'chasis', length: 20 })
	chasis!: string;

	@Column({ name: 'descripcion', type: 'text' })
	descripcion!: string;

	@Column({ name: 'price', type: 'int' })
	price!: number;
}
