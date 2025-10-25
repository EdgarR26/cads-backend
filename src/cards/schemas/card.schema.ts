// src/cards/schemas/card.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types as MongooseTypes } from 'mongoose';

export type CardDocument = Card & Document;

@Schema({ timestamps: true })
export class Card {
  @Prop({ required: true })
  nombre: string;

  // Reference al documento Type
  @Prop({ type: MongooseTypes.ObjectId, ref: 'Type', required: true })
  tipo: MongooseTypes.ObjectId;

  @Prop({ required: true, min: 0 })
  nivelDePoder: number;

  // Reference city
  @Prop({ type: MongooseTypes.ObjectId, ref: 'City', required: true })
  ciudadOrigen: MongooseTypes.ObjectId;

  @Prop()
  imagen: string; // URL string
}

export const CardSchema = SchemaFactory.createForClass(Card);
