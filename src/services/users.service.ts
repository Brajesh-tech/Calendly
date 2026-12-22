import {
  findAllUsers as findAllUsersRepo,
  findById as findByIdRepo,
} from '../repositories/users.repository.js';

export async function findAllUsers() {
  return findAllUsersRepo();
}

export async function findById(id: number) {
  return findByIdRepo(id);
}