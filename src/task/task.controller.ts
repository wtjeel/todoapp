import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { Task } from './task.entity';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';

@Controller('task')
export class TaskController {
  constructor(private taskService: TaskService) {}
  @UseGuards(JwtAuthGuard)
  @Get()
  findAll() {
    return this.taskService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.taskService.findById(id);
  }

  @Post()
  create(@Body() body: Partial<Task>) {
    return this.taskService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: Partial<Task>) {
    return this.taskService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.taskService.delete(id);
  }
}
