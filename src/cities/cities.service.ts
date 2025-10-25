import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { City } from './schemas/city.schema';
import { CreateCityDto } from './dto/create-city.dto';

@Injectable()
export class CitiesService {
  constructor(@InjectModel(City.name) private cityModel: Model<City>) {}
  create(dto: CreateCityDto) { return new this.cityModel(dto).save(); }
  findAll() { return this.cityModel.find().exec(); }
  findOne(id: string) { return this.cityModel.findById(id).exec(); }
  async remove(id: string) {
    const res = await this.cityModel.findByIdAndDelete(id).exec();
    if (!res) throw new NotFoundException('Ciudad no encontrada');
    return { deleted: true };
  }
}
