import { IsNumber, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateEmployeeDto {
  @IsString()
  name!: string;

  @Type(() => Number)
  @IsNumber()
  salary!: number;

  @IsString()
  address!: string;
}
