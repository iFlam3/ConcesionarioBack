import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum TransmisionTipo {
	Cadena = 'Cadena',
	Correa = 'Correa',
	Cardan = 'Cardán',
}

@Entity('motos')
export class Moto {
	@PrimaryGeneratedColumn({ name: 'id' })
	id!: number;

	@Column({ name: 'brand', length: 20 })
	brand!: string;

	@Column({ name: 'model', length: 30 })
	model!: string;

	@Column({ name: 'year', type: 'year' })
	year!: number;

	@Column({ name: 'displacement', type: 'smallint' })
	displacement!: number;

	@Column({ name: 'hp', type: 'smallint' })
	hp!: number;

	@Column({ name: 'vmax', type: 'smallint' })
	vmax!: number;

	@Column({
		name: 'transmission',
		type: 'enum',
		enum: TransmisionTipo,
	})
	transmission!: TransmisionTipo;

	@Column({ name: 'brakes', length: 50 })
	brakes!: string;

	@Column({ name: 'chassis', length: 50 })
	chassis!: string;

	@Column({ name: 'price', type: 'decimal', precision: 15, scale: 2 })
	price!: number;

	@Column({ name: 'description', type: 'text' })
	description!: string;
}
