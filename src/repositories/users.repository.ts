import { prisma } from '../config/database.js';

export async function findAllUsers() {
  return prisma.users.findMany();
}

export async function findById(id: number) {
  return prisma.users.findUnique({ where: { id } });
}