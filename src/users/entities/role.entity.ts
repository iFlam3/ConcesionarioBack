import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './user.entity';

export enum RoleName {
  User = 'user',
  Admin = 'admin',
}

@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn({ name: 'idRol' })
  idRol!: number;

  @Column({
    name: 'nombre',
    type: 'enum',
    enum: RoleName,
    nullable: true,
  })
  nombre!: RoleName | null;

  @OneToMany(() => User, (user) => user.role)
  users!: User[];
}
