import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { AssignmentsService } from './assignments.service';
import { CreateAssignmentDto, SubmitAssignmentDto } from './dto/assignment.dto';

@Controller('assignments')
export class AssignmentsController {
  constructor(private readonly assignmentsService: AssignmentsService) {}

  @Get()
  findAll(@Query('classId') classId?: string) {
    return this.assignmentsService.findAll(classId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.assignmentsService.findOne(id);
  }

  @Post()
  create(@Body() createAssignmentDto: CreateAssignmentDto) {
    const userId = 'temp-user-id';
    return this.assignmentsService.create(createAssignmentDto, userId);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<CreateAssignmentDto>,
  ) {
    return this.assignmentsService.update(id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.assignmentsService.remove(id);
  }

  @Post(':id/submit')
  submit(
    @Param('id') id: string,
    @Body() submitDto: SubmitAssignmentDto,
  ) {
    const userId = 'temp-user-id';
    return this.assignmentsService.submitAssignment(id, userId, submitDto);
  }

  @Get(':id/submissions')
  getSubmissions(@Param('id') id: string) {
    return this.assignmentsService.getSubmissions(id);
  }
}
