import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getAllUsers() {
    return {
      message: 'All Users Data',
    };
  }

  create(body: any) {
    return {
      message: 'user created',
      data: body,
    };
  }
  getById(id: number) {
    return {
      message: 'find the user by ID',
      UserId: id,
    };
  }
  deleteBtId(id: number) {
    return {
      message: 'delete the user',
      deleteId: id,
    };
  }
}
