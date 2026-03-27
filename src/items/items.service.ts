import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateItemDto } from './dto/create-item.dto';
import { Item } from '../generated/prisma/client';
import { ItemStatus } from 'src/generated/prisma/enums';

@Injectable()
export class ItemsService {
  constructor(private readonly prismaService: PrismaService) {}

  async findAll(): Promise<Item[]> {
    return await this.prismaService.item.findMany();
  }
  
  async findById(id: string): Promise<Item> {
    const item = await this.prismaService.item.findUnique({
      where: { id },
    });
    if (!item) {
      throw new NotFoundException('Item not found');
    } 
    return item; 
  }

  async create(createItemDto: CreateItemDto) :Promise<Item> {
    const { name, price, description } = createItemDto;
    return await this.prismaService.item.create({
      data: {
        name,
        price,
        description,
        status: ItemStatus.ON_SALE,
      }
    })
  }

  async updateStatus(id: string): Promise<Item> {
    return await this.prismaService.item.update({
      data: { status: ItemStatus.SOLD_OUT },
      where: { id },
    });
  }

  async delete(id: string)  { 
    await this.prismaService.item.delete({
      where: { id },
    });
  }
}
