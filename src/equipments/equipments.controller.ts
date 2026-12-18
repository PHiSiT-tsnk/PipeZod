import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { EquipmentsService } from './equipments.service.js';
import {
  createEquipmentSchema,
  equipmentQuerySchema,
  updateEquipmentSchema,
  type CreateEquipmentInput,
  type EquipmentQueryDto,
  type UpdateEquipmentInput,
} from './schema/equipment.schema.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(equipmentQuerySchema)) query: EquipmentQueryDto,
  ) {
    return this.equipmentsService.findAll(
      query.type,
      query.status,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(createEquipmentSchema))
    body: CreateEquipmentInput,
  ) {
    return this.equipmentsService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateEquipmentSchema))
    body: UpdateEquipmentInput,
  ) {
    return this.equipmentsService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}
