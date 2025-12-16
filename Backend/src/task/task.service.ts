import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TaskService {

  constructor(private readonly prismaService: PrismaService) {

  }

  async create(createTaskDto: CreateTaskDto) {
    const task = await this.prismaService.task.create({
      data: {
        description: createTaskDto.description,
      },
    });
    return task;
  }

  async findAll() {
    return await this.prismaService.task.findMany();
  }

  async findOne(id: number) {
    return await this.prismaService.task.findUnique({
      where: { id },
    });
  }

  update(id: number, updateTaskDto: UpdateTaskDto) {
    return `This action updates a #${id} task`;
  }

  async remove(id: number) {
    return this.prismaService.task.delete({
      where: { id },
    });
  }
}
