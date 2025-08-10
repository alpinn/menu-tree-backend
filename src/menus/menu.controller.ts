import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { MenusService } from './menu.service';
import type { CreateMenuDTO, Menu, UpdateMenuDTO } from './types/menu.type';

@Controller('menus')
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  async findAll(): Promise<Menu[]> {
    return this.menusService.findAll();
  }

  @Post()
  async create(@Body() data: CreateMenuDTO): Promise<Menu> {
    return this.menusService.create(data);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() data: UpdateMenuDTO,
  ): Promise<Menu> {
    return this.menusService.update(id, data);
  }
}
