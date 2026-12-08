import { Controller, Get, Post, Body, Patch, Param, Delete, SerializeOptions, Query } from '@nestjs/common';
import { CategoryService } from './category.service.js';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { CategoryEntity, CategoryEntityResponse } from './entities/category.entity.js';

export interface CategorySearchQuery {
  page: number;
  pageSize: number;
  name?: string;
}

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoryService.create(createCategoryDto);
  }

  @Get()
  @SerializeOptions({ type: CategoryEntityResponse, excludeExtraneousValues: true })
  findAll(@Query() query: CategorySearchQuery) {
    return this.categoryService.findAll(query);
  }

  @Get(':id')
  @SerializeOptions({ type: CategoryEntity, excludeExtraneousValues: true, groups: ['detail'] })
  findOne(@Param('id') id: string) {
    return this.categoryService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    return this.categoryService.update(+id, updateCategoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.categoryService.remove(+id);
  }
}
