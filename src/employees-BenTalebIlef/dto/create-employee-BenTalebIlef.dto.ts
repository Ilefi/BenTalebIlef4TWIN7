import { IsString, IsNumber, IsIn, Min } from 'class-validator';

export class CreateEmployeeBenTalebIlefDto {
  @IsString()
  fullName: string;

  @IsNumber()
  @IsIn([1, 2, 3], { message: 'Le rank doit être 1, 2 ou 3' })
  rank: number;

  @IsNumber()
  @Min(0, { message: 'Le salaire doit être positif' })
  salary: number;
}