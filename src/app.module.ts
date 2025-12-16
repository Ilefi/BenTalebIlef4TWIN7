import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesBenTalebIlefModule } from './employees-BenTalebIlef/employees-BenTalebIlef.module';
import { EmployeeBenTalebIlef } from './employees-BenTalebIlef/entities/employee-BenTalebIlef.entity';


@Module({
  imports: [
    EmployeesBenTalebIlefModule,
    TypeOrmModule.forRoot({
      type: 'mongodb',
      host: 'localhost',
      port: 27017,
      database: 'entrepriseA',
      entities: [EmployeeBenTalebIlef],
      synchronize: true,
    }),
  ],
})
export class AppModule {}