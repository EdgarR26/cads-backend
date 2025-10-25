import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { TypesService } from './types.service';
import { CreateTypeDto } from './dto/create-type.dto';

@Controller('types')
export class TypesController {
  constructor(private readonly svc: TypesService) {}
  @Post() create(@Body() dto: CreateTypeDto) { return this.svc.create(dto); }
  @Get() findAll() { return this.svc.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.svc.findOne(id); }
  @Delete(':id') remove(@Param('id') id: string) { return this.svc.remove(id); }
}
