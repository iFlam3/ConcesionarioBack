import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from './entities/role.entity';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  private readonly saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS ?? 10);

  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const passwordHash = await bcrypt.hash(
      createUserDto.password,
      this.saltRounds,
    );

    const user = this.usersRepository.create({
      nombre: createUserDto.nombre,
      apellido: createUserDto.apellido,
      cedula: createUserDto.cedula,
      correo: createUserDto.correo,
      password: passwordHash,
      telefono: createUserDto.telefono,
      status: createUserDto.status,
      ventasTotales: createUserDto.ventasTotales,
      role: this.buildRoleReference(createUserDto.idRol),
    });

    const saved = await this.usersRepository.save(user);
    return this.toSafeUser(saved);
  }

  async findAll() {
    const users = await this.usersRepository.find({
      order: { fechaRegistro: 'DESC' },
    });

    return users.map((user) => this.toSafeUser(user));
  }

  async findOne(idUser: number) {
    const user = await this.usersRepository.findOne({ where: { idUser } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.toSafeUser(user);
  }

  findByCorreo(correo: string) {
    return this.usersRepository.findOne({ where: { correo } });
  }

  async update(idUser: number, updateUserDto: UpdateUserDto) {
    const user = await this.usersRepository.findOne({ where: { idUser } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (updateUserDto.password) {
      user.password = await bcrypt.hash(
        updateUserDto.password,
        this.saltRounds,
      );
    }

    if (updateUserDto.nombre) {
      user.nombre = updateUserDto.nombre;
    }

    if (updateUserDto.apellido) {
      user.apellido = updateUserDto.apellido;
    }

    if (updateUserDto.cedula) {
      user.cedula = updateUserDto.cedula;
    }

    if (updateUserDto.correo) {
      user.correo = updateUserDto.correo;
    }

    if (updateUserDto.telefono) {
      user.telefono = updateUserDto.telefono;
    }

    if (updateUserDto.status) {
      user.status = updateUserDto.status;
    }

    if (updateUserDto.ventasTotales) {
      user.ventasTotales = updateUserDto.ventasTotales;
    }

    if (updateUserDto.idRol) {
      user.role = this.buildRoleReference(updateUserDto.idRol);
    }

    const saved = await this.usersRepository.save(user);
    return this.toSafeUser(saved);
  }

  async remove(idUser: number) {
    const user = await this.usersRepository.findOne({ where: { idUser } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.usersRepository.remove(user);
    return { deleted: true };
  }

  private buildRoleReference(idRol?: number) {
    return { idRol: idRol ?? 1 } as Role;
  }

  private toSafeUser(user: User) {
    const { password, ...rest } = user;
    return rest;
  }
}
