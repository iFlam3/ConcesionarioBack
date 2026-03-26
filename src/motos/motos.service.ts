import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMotoDto } from './dto/create-moto.dto';
import { UpdateMotoDto } from './dto/update-moto.dto';
import { Moto } from './entities/moto.entity';

@Injectable()
export class MotosService {
  constructor(
    @InjectRepository(Moto)
    private readonly motosRepository: Repository<Moto>,
  ) {}

  create(createMotoDto: CreateMotoDto) {
    const moto = this.motosRepository.create(createMotoDto);
    return this.motosRepository.save(moto);
  }

  findAll() {
    return this.motosRepository.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number) {
    const moto = await this.motosRepository.findOne({ where: { id } });
    if (!moto) {
      throw new NotFoundException('Moto not found');
    }

    return moto;
  }

  async update(id: number, updateMotoDto: UpdateMotoDto) {
    const moto = await this.motosRepository.findOne({ where: { id } });
    if (!moto) {
      throw new NotFoundException('Moto not found');
    }

    Object.assign(moto, updateMotoDto);
    return this.motosRepository.save(moto);
  }

  async remove(id: number) {
    const moto = await this.motosRepository.findOne({ where: { id } });
    if (!moto) {
      throw new NotFoundException('Moto not found');
    }

    await this.motosRepository.remove(moto);
    return { deleted: true };
  }
}
