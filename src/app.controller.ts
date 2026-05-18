import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { AppService } from './app.service';

@Controller('/user')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getAllUsers() {
    return this.appService.getAllUsers();
  }
  @Post()
  createUser(@Body() body: any) {
    return this.appService.create(body);
  }
  @Get('/data')
  searchUser(@Query('name') name: string, @Query('age') age: string) {
    return {
      message: 'Query Parameters',
      name,
      age,
    };
  }

  @Delete(':id')
  deleteById(@Param('id', ParseIntPipe) id: number) {
    return this.appService.deleteBtId(id);
  }
  @Get(':id')
  getById(@Param('id', ParseIntPipe) id: number) {
    return this.appService.getById(id);
  }
}
