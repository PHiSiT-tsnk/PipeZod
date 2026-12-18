import { Injectable, NotFoundException } from '@nestjs/common';
import type {
  Equipment,
  EquipmentStatus,
  EquipmentType,
} from './equipments.data.js';
import { equipments } from './equipments.data.js';
import type {
  CreateEquipmentInput,
  UpdateEquipmentInput,
} from './schema/equipment.schema.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  findAll(
    type: EquipmentType | undefined,
    status: EquipmentStatus | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter((item) => {
      if (type && item.type !== type) return false;
      if (status && item.status !== status) return false;
      return true;
    });

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((item) => item.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const equipment = this.items.find((item) => item.id === id);
    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return equipment;
  }

  create(input: CreateEquipmentInput): Equipment {
    const equipment: Equipment = { id: this.nextId++, ...input };
    this.items.push(equipment);
    return equipment;
  }

  update(id: number, changes: UpdateEquipmentInput): Equipment {
    const equipment = this.findOne(id);
    Object.assign(equipment, changes);
    return equipment;
  }

  remove(id: number): void {
    const equipment = this.findOne(id);
    this.items.splice(this.items.indexOf(equipment), 1);
  }
}
