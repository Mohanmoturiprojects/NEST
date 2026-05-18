import { Inject, Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from './entities/employee.entity';
import { Repository } from 'typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,

    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
  ) {}

  async create(createEmployeeDto: CreateEmployeeDto) {
    // create entity object
    const employee = this.employeeRepository.create(createEmployeeDto);

    // save into database
    return await this.employeeRepository.save(employee);
  }
  async findAll() {
    // check cache first
    const cachedEmployees = await this.cacheManager.get('employees');

    if (cachedEmployees) {
      console.log('Data from CACHE');

      return cachedEmployees;
    }

    console.log('Data from DATABASE');

    // DB call
    const employees = await this.employeeRepository.find();

    // store into cache
    await this.cacheManager.set('employees', employees, 10000);

    return employees;
  }

  async findOne(id: number) {
    const cacheKey = `employee_${id}`;

    const cachedEmployee = await this.cacheManager.get(cacheKey);

    if (cachedEmployee) {
      console.log('Data from CACHE');
      return cachedEmployee;
    }
    console.log('Data from db');
    const employee = await this.employeeRepository.findOne({
      where: { id },
    });
    if (employee) {
      await this.cacheManager.set(cacheKey, employee, 100000);
    } else {
      return 'Employee not found';
    }
    return employee;
  }

  async update(
    id: number,
    updateEmployeeDto: UpdateEmployeeDto,
  ): Promise<Employee | null> {
    await this.employeeRepository.update(id, updateEmployeeDto);

    return await this.employeeRepository.findOne({
      where: { id },
    });
  }

  remove(id: number) {
    return this.employeeRepository.delete(id);
  }
}
