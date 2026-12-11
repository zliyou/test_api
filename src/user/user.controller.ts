import { Controller, Get, Post, Body, Patch, Param, Delete, SerializeOptions, Query, UseGuards, Req, HttpCode } from '@nestjs/common';
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UserEntity, UserEntityResponse } from './entities/user.entity.js';

export interface UserSearchQuery {
  page: number
  pageSize: number
  name?: string
  email?: string
}

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  @SerializeOptions({ type: UserEntityResponse, excludeExtraneousValues: true })
  findAll(@Query() query: UserSearchQuery) {
    return this.userService.findAll(query);
  }


  @Get('baseinfo')
  @SerializeOptions({ type: UserEntity, excludeExtraneousValues: true, groups: ['detail'] })
  getBaseInfo(@Req() req: Request & {token_user: {id: number}}) {
    const id = req.token_user.id
    return this.userService.findOne(+id);
  }

  @Get(':id')
  @SerializeOptions({ type: UserEntity, excludeExtraneousValues: true, groups: ['detail'] })
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }


  @Patch()
  update(@Body('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
