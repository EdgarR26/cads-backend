import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CardsModule } from './cards/cards.module';
import { TypesModule } from './types/types.module';
import { CitiesModule } from './cities/cities.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb+srv://ramirezedgar26:2606@cartasdb.3irffh6.mongodb.net/cartasdb?retryWrites=true&w=majority',
    ),
    CardsModule,
    TypesModule,
    CitiesModule,
  ],
})
export class AppModule {}
