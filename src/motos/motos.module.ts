import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MotosService } from './motos.service';
import { MotosController } from './motos.controller';
import { Moto } from './entities/moto.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Moto])],
  controllers: [MotosController],
  providers: [MotosService],
})
export class MotosModule {}
