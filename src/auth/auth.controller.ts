import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service';
import type { LoginDto } from './dto/login.dto';
import type { RegisterDto } from './dto/register.dto';
import { CurrentUser } from './decorators/current-user.decorator';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { LocalAuthGuard } from './guards/local-auth.guard';
import type { RoleName } from '../users/entities/role.entity';

type AuthUser = {
	idUser: number;
	correo: string;
	role?: RoleName | null;
};
type RequestWithUser = Request & { user: AuthUser };

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@Post('register')
	register(@Body() registerDto: RegisterDto) {
		return this.authService.register(registerDto);
	}

	@UseGuards(LocalAuthGuard)
	@Post('login')
	login(@Req() req: RequestWithUser, @Body() _loginDto: LoginDto) {
		return this.authService.login(req.user);
	}

	@UseGuards(JwtAuthGuard)
	@Get('me')
	me(@CurrentUser() user: AuthUser) {
		return this.authService.profile(user);
	}
}
