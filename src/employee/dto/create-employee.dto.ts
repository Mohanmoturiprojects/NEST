import { IsNumber, IsString } from 'class-validator';
//import { Type } from 'class-transformer';

export class CreateEmployeeDto {
  @IsString()
  name!: string;

  @IsNumber()
  salary!: number;

  @IsString()
  address!: string;
}
