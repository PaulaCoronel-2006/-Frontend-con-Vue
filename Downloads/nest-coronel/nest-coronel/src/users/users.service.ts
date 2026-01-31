import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

export type User = {
  id: number;
  nombre: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt?: Date;
};

@Injectable()
export class UsersService {
  private users: User[] = [];
  private idCounter = 1;

  create(createUserDto: CreateUserDto) {
    const newUser: User = {
      id: this.idCounter++,
      nombre: createUserDto.nombre,
      email: createUserDto.email,
      password: createUserDto.password,
      createdAt: new Date(),
    };
    this.users.push(newUser);

    // Devuelve usuario sin password
    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  findAll() {
    return this.users.map(({ password, ...u }) => u);
  }

  findOne(id: number) {
    const user = this.users.find(u => u.id === id);
    if (!user) return undefined;
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  findById(id: number) {
    return this.users.find(u => u.id === id);
  }

  findByEmail(email: string) {
    return this.users.find(u => u.email === email);
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    const user = this.users.find(u => u.id === id);
    if (!user) return undefined;

    Object.assign(user, updateUserDto);
    user.updatedAt = new Date();

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  remove(id: number) {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return false;
    this.users.splice(index, 1);
    return true;
  }
}
