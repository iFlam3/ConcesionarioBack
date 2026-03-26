import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseService } from './database/database.service';
import { CarrosModule } from './carros/carros.module';
import { MotosModule } from './motos/motos.module';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useClass: DatabaseService,
    }),
    UsersModule,
    AuthModule,
    CarrosModule,
    MotosModule,
  ],
})
export class AppModule {}
