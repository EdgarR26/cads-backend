import { IsMongoId, IsInt, Min, IsString, IsNotEmpty } from 'class-validator';

export class CreateCardDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsMongoId()
  tipo: string;

  @IsInt()
  @Min(0)
  nivelDePoder: number;

  @IsMongoId()
  ciudadOrigen: string;

  @IsString()
  @IsNotEmpty()
  imagen: string;
}
