import { RoleName } from '../../users/entities/role.entity';

export interface JwtPayload {
  sub: number;
  correo: string;
  role: RoleName | null;
}
