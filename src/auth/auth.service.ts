import { ConflictException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { RoleName } from '../users/entities/role.entity';

@Injectable()
export class AuthService {
	constructor(
		private readonly usersService: UsersService,
		private readonly jwtService: JwtService,
	) {}

	async validateUser(correo: string, password: string) {
		const user = await this.usersService.findByCorreo(correo);
		if (!user) {
			return null;
		}

		const isMatch = await bcrypt.compare(password, user.password);
		if (!isMatch) {
			return null;
		}

		return user;
	}

	async register(registerDto: RegisterDto) {
		const existing = await this.usersService.findByCorreo(registerDto.correo);
		if (existing) {
			throw new ConflictException('Correo ya registrado');
		}

		const user = await this.usersService.create(registerDto);
		return this.login(user);
	}

	login(
		user: {
			idUser: number;
			correo: string;
			role?: RoleName | { nombre?: RoleName | null } | null;
		},
	) {
		const roleName = this.resolveRoleName(user.role);
		const payload: JwtPayload = {
			sub: user.idUser,
			correo: user.correo,
			role: roleName,
		};

		return {
			accessToken: this.jwtService.sign(payload),
			user: {
				idUser: user.idUser,
				correo: user.correo,
				role: roleName,
			},
		};
	}

	profile(
		user: {
			idUser: number;
			correo: string;
			role?: RoleName | { nombre?: RoleName | null } | null;
		},
	) {
		return {
			idUser: user.idUser,
			correo: user.correo,
			role: this.resolveRoleName(user.role),
		};
	}

	private resolveRoleName(
		role: RoleName | { nombre?: RoleName | null } | null | undefined,
	): RoleName | null {
		if (!role) {
			return null;
		}

		if (typeof role === 'string') {
			return role;
		}

		return role.nombre ?? null;
	}
}
