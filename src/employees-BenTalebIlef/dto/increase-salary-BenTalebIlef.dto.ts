import { IsNumber, Min, Max } from 'class-validator';

export class IncreaseSalaryBenTalebIlefDto {
  @IsNumber()
  @Min(0, { message: 'Le pourcentage doit être positif' })
  @Max(100, { message: 'Le pourcentage ne peut dépasser 100%' })
  percentage: number;
}