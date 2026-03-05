import { ForbiddenException, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

interface FindAllParams {
  search?: string;
  tags?: string[];
}

@Injectable()
export class PromptsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(params: FindAllParams = {}) {
    const { search, tags } = params;

    const where: Prisma.PromptWhereInput = {};

    if (search && search.trim().length > 0) {
      const q = search.trim();
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { body: { contains: q, mode: 'insensitive' } },
      ];
    }

    if (tags && tags.length > 0) {
      where.tags = {
        hasEvery: tags,
      };
    }

    return this.prisma.prompt.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(dto: {
    title: string;
    body: string;
    tags?: string[];
    authorId: string;
  }) {
    return this.prisma.prompt.create({
      data: {
        title: dto.title,
        body: dto.body,
        tags: dto.tags ?? [],
        authorId: dto.authorId,
      },
    });
  }

  async update(
    id: string,
    userId: string,
    dto: { title?: string; body?: string; tags?: string[] },
  ) {
    const existing = await this.prisma.prompt.findUnique({
      where: { id },
    });

    if (!existing || existing.authorId !== userId) {
      throw new ForbiddenException('You cannot modify this prompt');
    }

    return this.prisma.prompt.update({
      where: { id },
      data: {
        title: dto.title ?? existing.title,
        body: dto.body ?? existing.body,
        tags: dto.tags ?? existing.tags,
      },
    });
  }

  async remove(id: string, userId: string) {
    const existing = await this.prisma.prompt.findUnique({
      where: { id },
    });

    if (!existing || existing.authorId !== userId) {
      throw new ForbiddenException('You cannot delete this prompt');
    }

    await this.prisma.prompt.delete({
      where: { id },
    });

    return { success: true };
  }
}

