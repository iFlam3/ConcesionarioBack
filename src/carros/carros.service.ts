import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCarroDto } from './dto/create-carro.dto';
import { UpdateCarroDto } from './dto/update-carro.dto';
import { Carro } from './entities/carro.entity';

@Injectable()
export class CarrosService {
  constructor(
    @InjectRepository(Carro)
    private readonly carrosRepository: Repository<Carro>,
  ) {}

  create(createCarroDto: CreateCarroDto) {
    const carro = this.carrosRepository.create(createCarroDto);
    return this.carrosRepository.save(carro);
  }

  findAll() {
    return this.carrosRepository.find({ order: { idCarro: 'DESC' } });
  }

  async findOne(idCarro: number) {
    const carro = await this.carrosRepository.findOne({ where: { idCarro } });
    if (!carro) {
      throw new NotFoundException('Carro not found');
    }

    return carro;
  }

  async update(idCarro: number, updateCarroDto: UpdateCarroDto) {
    const carro = await this.carrosRepository.findOne({ where: { idCarro } });
    if (!carro) {
      throw new NotFoundException('Carro not found');
    }

    Object.assign(carro, updateCarroDto);
    return this.carrosRepository.save(carro);
  }

  async remove(idCarro: number) {
    const carro = await this.carrosRepository.findOne({ where: { idCarro } });
    if (!carro) {
      throw new NotFoundException('Carro not found');
    }

    await this.carrosRepository.remove(carro);
    return { deleted: true };
  }
}
