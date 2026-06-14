import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersGateway } from './users.gateway';
import { ExternalUser } from '../user.types';
import * as users from '../data/users.json';

@Injectable()
export class LocalUsersGateway implements UsersGateway {

  fetchAll(): Promise<ExternalUser[]> {
    return Promise.resolve(users);
  }

  fetchById(id: number): Promise<ExternalUser> {
    const user = users.find(u => u.id === id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return Promise.resolve(user);
  }
}