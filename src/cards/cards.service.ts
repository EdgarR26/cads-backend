import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Card, CardDocument } from './schemas/card.schema';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';

@Injectable()
export class CardsService {
  constructor(@InjectModel(Card.name) private cardModel: Model<CardDocument>) {}

  async create(dto: CreateCardDto): Promise<Card> {
    const created = new this.cardModel(dto);
    return created.save();
  }

  async findAll(): Promise<Card[]> {
    return this.cardModel.find().populate('tipo').populate('ciudadOrigen').exec();
  }

  async findOne(id: string): Promise<Card> {
    const doc = await this.cardModel.findById(id).populate('tipo').populate('ciudadOrigen').exec();
    if (!doc) throw new NotFoundException('Carta no encontrada');
    return doc;
  }

  async update(id: string, dto: UpdateCardDto): Promise<Card> {
    const updated = await this.cardModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!updated) throw new NotFoundException('Carta no encontrada');
    return updated;
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const res = await this.cardModel.findByIdAndDelete(id).exec();
    if (!res) throw new NotFoundException('Carta no encontrada');
    return { deleted: true };
  }
}
