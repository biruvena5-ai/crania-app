import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Assignment, AssignmentSubmission } from './entities/assignment.entity';
import { CreateAssignmentDto, SubmitAssignmentDto } from './dto/assignment.dto';

@Injectable()
export class AssignmentsService {
  constructor(
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,
    @InjectRepository(AssignmentSubmission)
    private readonly submissionRepository: Repository<AssignmentSubmission>,
  ) {}

  async findAll(classId?: string): Promise<Assignment[]> {
    const query = this.assignmentRepository
      .createQueryBuilder('assignment')
      .leftJoinAndSelect('assignment.creator', 'creator')
      .select(['assignment', 'creator.id', 'creator.fullName']);

    if (classId) {
      query.where('assignment.classId = :classId', { classId });
    }

    query.orderBy('assignment.dueDate', 'ASC');
    return query.getMany();
  }

  async findOne(id: string): Promise<Assignment> {
    const assignment = await this.assignmentRepository.findOne({
      where: { id },
      relations: ['creator'],
    });

    if (!assignment) {
      throw new NotFoundException('Assignment not found');
    }

    return assignment;
  }

  async create(createAssignmentDto: CreateAssignmentDto, userId: string): Promise<Assignment> {
    const assignment = this.assignmentRepository.create({
      ...createAssignmentDto,
      createdBy: userId,
    });

    return this.assignmentRepository.save(assignment);
  }

  async update(id: string, updateData: Partial<CreateAssignmentDto>): Promise<Assignment> {
    await this.assignmentRepository.update(id, updateData);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    const result = await this.assignmentRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Assignment not found');
    }
  }

  async submitAssignment(
    assignmentId: string,
    userId: string,
    submitDto: SubmitAssignmentDto,
  ): Promise<AssignmentSubmission> {
    const submission = this.submissionRepository.create({
      assignmentId,
      userId,
      ...submitDto,
    });

    return this.submissionRepository.save(submission);
  }

  async getSubmissions(assignmentId: string): Promise<AssignmentSubmission[]> {
    return this.submissionRepository.find({
      where: { assignmentId },
      relations: ['user'],
    });
  }
}
