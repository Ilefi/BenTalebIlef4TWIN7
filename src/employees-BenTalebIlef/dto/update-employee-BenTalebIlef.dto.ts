import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeBenTalebIlefDto } from './create-employee-BenTalebIlef.dto';

export class UpdateEmployeeBenTalebIlefDto extends PartialType(CreateEmployeeBenTalebIlefDto) {
  // Tous les champs optionnels hérités
}