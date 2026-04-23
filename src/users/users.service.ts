import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users: { email: string; password: string }[] = [];

  createUser(email: string, password: string) {
    const user = { email, password };
    this.users.push(user);

    console.log('USERS ARRAY:', this.users); // 🔥 DEBUG LINE

    return user;
  }

  findByEmail(email: string) {
    return this.users.find((user) => user.email === email);
  }
}