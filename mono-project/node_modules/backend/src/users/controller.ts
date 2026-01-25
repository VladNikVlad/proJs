import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './service';
import type { User } from './service';

@Controller('api/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getAll() {
    return this.usersService.findAll();
  }

  @Post()
  create(@Body() user: User) {
    return this.usersService.create(user);
  }
}
