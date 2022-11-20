import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Roles } from 'src/auth/role.decorator';
import { Role } from 'src/auth/role.enum';
import { RolesGuard } from 'src/auth/roles.guard';
import { ErrorControllerHelper } from 'src/utils/error-controller.helper';
import { PatientDto } from './patients.dto';
import { PatientsService } from './patients.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('patients')
export class PatientsController {
  constructor(private PatientService: PatientsService) {}

  @Get()
  @Roles(Role.User)
  async findAll() {
    return this.PatientService.findAll();
  }

  @Post()
  @Roles(Role.User)
  async create(@Body() createPatientDto: PatientDto) {
    const current = await this.PatientService.findByEnroll(
      createPatientDto.enroll,
    );
    if (current) {
      return ErrorControllerHelper.createWithMessage(
        'Já existe um paciente com este número de prontuário',
      );
    }
    return this.PatientService.createPatient(createPatientDto);
  }
}
