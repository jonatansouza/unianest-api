import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Roles } from 'src/auth/role.decorator';
import { Role } from 'src/auth/role.enum';
import { RolesGuard } from 'src/auth/roles.guard';
import { ErrorControllerHelper } from 'src/utils/error-controller.helper';
import { DischargeDto } from './discharge.dto';
import { PatientDto } from './patients.dto';
import { PatientsService } from './patients.service';
import { RpaDto } from './rpa.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('patients')
export class PatientsController {
  constructor(private patientService: PatientsService) {}

  @Get()
  @Roles(Role.User)
  async findAll() {
    return this.patientService.findAllSortedByDate();
  }

  @Post()
  @Roles(Role.User)
  async create(@Body() createPatientDto: PatientDto) {
    const current = await this.patientService.findByEnroll(
      createPatientDto.enroll,
    );
    if (current) {
      return ErrorControllerHelper.createWithMessage(
        'Já existe um paciente com este número de prontuário',
      );
    }
    return this.patientService.createPatient(createPatientDto);
  }

  @Post(':id/rpa')
  @Roles(Role.User)
  async createRpa(@Param('id') id: string, @Body() rpaDto: RpaDto) {
    return this.patientService.AddRpa(id, rpaDto);
  }

  @Post(':id/discharge')
  @Roles(Role.User)
  async createDischarge(
    @Param('id') id: string,
    @Body() dischargeDto: DischargeDto,
  ) {
    return this.patientService.AddDischarge(id, dischargeDto);
  }

  @Get(':id')
  @Roles(Role.User)
  async byId(@Param('id') id: string) {
    return this.patientService.findById(id);
  }

  @Put(':id')
  @Roles(Role.User)
  async updateHasAlert(
    @Param('id') id: string,
    @Body() payload: { hasAlert: boolean },
  ) {
    return this.patientService.updateHasAlert(id, payload?.hasAlert);
  }
}
