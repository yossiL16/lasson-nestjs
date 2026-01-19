import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
    findAll() {
    return this.usersService.findAll()
  }

//  @Get('intern')
//   findAllInterns(){
//     return []
//   }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id)
  }

 @Post()
  create(@Body() user : {name: string, email: string, role: 'INTERN' | 'ENGINEER' | 'ADMIN'}) {
    return this.usersService.create(user)
  }


  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() userUpdate: {name?: string, email?: string, role?: 'INTERN' | 'ENGINEER' | 'ADMIN'}) {
    return this.usersService.update(id, userUpdate);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.delete(id);
  }
}
