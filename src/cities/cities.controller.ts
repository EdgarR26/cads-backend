import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { CitiesService } from './cities.service';
import { CreateCityDto } from './dto/create-city.dto';

@Controller('cities')
export class CitiesController {
  constructor(private readonly svc: CitiesService) {}
  @Post() create(@Body() dto: CreateCityDto) { return this.svc.create(dto); }
  @Get() findAll() { return this.svc.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.svc.findOne(id); }
  @Delete(':id') remove(@Param('id') id: string) { return this.svc.remove(id); }
}
