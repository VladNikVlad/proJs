import { Body, Controller, Param, Get, Post } from '@nestjs/common';
import { UsersService } from './service';
import type { User } from './interface/user.interface';

@Controller('api/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getAll() {
    return this.usersService.findAll();
  }

  @Get('/:id')
  getById(@Param('id') id: string) {
    return this.usersService.findById(Number(id));
  }

  @Post()
  create(@Body() user: User) {
    return this.usersService.create(user);
  }
}
