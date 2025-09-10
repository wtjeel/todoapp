import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task) private taskRepository: Repository<Task>,
  ) {}

  create(data: Partial<Task>) {
    return this.taskRepository.save(data);
  }

  findAll() {
    return this.taskRepository.find();
  }

  async findById(id: string) {
    const task = await this.taskRepository.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException('This task is not found');
    }
    return task;
  }

  async update(id: string, updateData: Partial<Task>) {
    const task = await this.taskRepository.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException('Task is not found');
    }
    Object.assign(task, updateData);
    return this.taskRepository.save(task);
  }

  delete(id: string) {
    return this.taskRepository.delete(id);
  }
}
