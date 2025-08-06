/* eslint-disable prettier/prettier */
// src/prisma/prisma.module.ts
import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.services';

@Module({
  providers: [PrismaService],
  exports: [PrismaService], // 👈 Important: Export it so other modules can use it
})
export class PrismaModule {}
