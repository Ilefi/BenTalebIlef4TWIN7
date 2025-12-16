import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeeBenTalebIlef } from './entities/employee-BenTalebIlef.entity';
import { EmployeesBenTalebIlefService } from './employees-BenTalebIlef.service';
import { EmployeesBenTalebIlefController } from './employees-BenTalebIlef.controller';
import { EmployeeValidationBenTalebIlefMiddleware } from './middleware/employee-validation-BenTalebIlef.middleware';
import { SalaryAlertBenTalebIlefGateway } from './gateways/salary-alert-BenTalebIlef.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([EmployeeBenTalebIlef])],
  controllers: [EmployeesBenTalebIlefController],
  providers: [EmployeesBenTalebIlefService, SalaryAlertBenTalebIlefGateway],
  exports: [EmployeesBenTalebIlefService],
})
export class EmployeesBenTalebIlefModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(EmployeeValidationBenTalebIlefMiddleware)
      .forRoutes('employees/AddEmploye');
  }
}