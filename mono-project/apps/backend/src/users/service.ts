import { Injectable } from '@nestjs/common';
import { User } from './interface/user.interface';
import { toUserDto, toUsersDto } from './mapper/user.mapper';
import { UserDto } from './dto/user-dto';

@Injectable()
export class UsersService {
  private users: User[] = [];

  findById(id: number): UserDto {
    const user = this.users.find((user) => user.id === id);
    if (!user) throw new Error('User not found');

    return toUserDto(user);
  }

  findAll(): UserDto[] {
    return toUsersDto(this.users);
  }

  create(user: User): User {
    user.createDate = new Date();
    this.users.push(user);
    return user;
  }
}
