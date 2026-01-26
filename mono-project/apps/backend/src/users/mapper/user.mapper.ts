import { User } from '../interface/user.interface';
import { UserDto } from '../dto/user-dto';

export function toUserDto(user: User): UserDto {
  return {
    email: user.email,
    id: user.id,
  };
}

export function toUsersDto(users: User[]): UserDto[] {
  return users.map(toUserDto);
}
