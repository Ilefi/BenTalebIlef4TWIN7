import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  UsePipes,
  ValidationPipe
} from '@nestjs/common';
import { EmployeesBenTalebIlefService } from './employees-BenTalebIlef.service';
import { CreateEmployeeBenTalebIlefDto } from './dto/create-employee-BenTalebIlef.dto';
import { UpdateEmployeeBenTalebIlefDto } from './dto/update-employee-BenTalebIlef.dto';
import { IncreaseSalaryBenTalebIlefDto } from './dto/increase-salary-BenTalebIlef.dto';

@Controller('employees')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class EmployeesBenTalebIlefController {
  constructor(private readonly employeesBenTalebIlefService: EmployeesBenTalebIlefService) {}

  // ✅ 1. AJOUT D'UN EMPLOYÉ
  @Post('AddEmploye')
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createEmployeeDto: CreateEmployeeBenTalebIlefDto) {
    return this.employeesBenTalebIlefService.create(createEmployeeDto);
  }

  // ✅ 2. AFFICHAGE TOUS LES EMPLOYÉS
  @Get('showEmployees')
  async findAll() {
    return this.employeesBenTalebIlefService.findAll();
  }

  // ✅ 3. AFFICHAGE UN EMPLOYÉ PAR ID
  @Get('showEmploye/:id')
  async findOne(@Param('id') id: string) {
    return this.employeesBenTalebIlefService.findOne(id);
  }

  // ✅ 4. SUPPRESSION D'UN EMPLOYÉ
  @Delete('DeleteEmploye/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    return this.employeesBenTalebIlefService.remove(id);
  }

  // ✅ 5. MODIFICATION D'UN EMPLOYÉ
  @Put('UpdateEmploye/:id')
  async update(
    @Param('id') id: string,
    @Body() updateEmployeeDto: UpdateEmployeeBenTalebIlefDto,
  ) {
    return this.employeesBenTalebIlefService.update(id, updateEmployeeDto);
  }

  // ✅ 6. RECHERCHE PAR NOM
  @Get('searchByName/:fullName')
  async searchByName(@Param('fullName') fullName: string) {
    return this.employeesBenTalebIlefService.searchByName(fullName);
  }

  // ✅ 7. AUGMENTATION DU SALAIRE
  @Post('increaseSalary/:id')
  async increaseSalary(
    @Param('id') id: string,
    @Body() increaseSalaryDto: IncreaseSalaryBenTalebIlefDto,
  ) {
    return this.employeesBenTalebIlefService.increaseSalary(id, increaseSalaryDto);
  }

  // ✅ 8. MOYENNE DES SALAIRES
  @Get('aboveAverage')
  async findAboveAverage() {
    return this.employeesBenTalebIlefService.findAboveAverage();
  }

  // ✅ 9. RECHERCHE PAR RANK
  @Get('rank/:minRank')
  async findByRank(@Param('minRank') minRank: number) {
    return this.employeesBenTalebIlefService.findByRank(minRank);
  }
}