import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Type } from './schemas/type.schema';
import { CreateTypeDto } from './dto/create-type.dto';

@Injectable()
export class TypesService {
  constructor(@InjectModel(Type.name) private typeModel: Model<Type>) {}

  create(dto: CreateTypeDto) { return new this.typeModel(dto).save(); }
  findAll() { return this.typeModel.find().exec(); }
  findOne(id: string) { return this.typeModel.findById(id).exec(); }
  async remove(id: string) {
    const res = await this.typeModel.findByIdAndDelete(id).exec();
    if (!res) throw new NotFoundException('Tipo no encontrado');
    return { deleted: true };
  }
}
