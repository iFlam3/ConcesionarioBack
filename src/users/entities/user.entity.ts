import {
	Column,
	CreateDateColumn,
	Entity,
	JoinColumn,
	ManyToOne,
	PrimaryGeneratedColumn,
} from 'typeorm';
import { Role } from './role.entity';

export enum UserStatus {
	Activo = 'Activo',
	Inactivo = 'Inactivo',
}

@Entity('users')
export class User {
	@PrimaryGeneratedColumn({ name: 'idUser' })
	idUser!: number;

	@Column({ name: 'nombre', length: 100 })
	nombre!: string;

	@Column({ name: 'apellido', length: 100 })
	apellido!: string;

	@Column({ name: 'cedula', length: 15 })
	cedula!: string;

	@Column({ name: 'correo', length: 100, unique: true })
	correo!: string;

	@Column({ name: 'password', length: 255 })
	password!: string;

	@Column({ name: 'telefono', length: 20 })
	telefono!: string;

	@Column({
		name: 'status',
		type: 'enum',
		enum: UserStatus,
		default: UserStatus.Activo,
	})
	status!: UserStatus;

	@Column({ name: 'ventasTotales', type: 'decimal', precision: 15, scale: 2, default: 0 })
	ventasTotales!: string;

	@CreateDateColumn({ name: 'fechaRegistro', type: 'datetime' })
	fechaRegistro!: Date;

	@ManyToOne(() => Role, (role) => role.users, { eager: true })
	@JoinColumn({ name: 'idRol' })
	role!: Role;
}
