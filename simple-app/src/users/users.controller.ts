import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
    findAll() {
    return []
  }

 @Get('intern')
  findAllInterns(){
    return []
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return{ id }
  }

 @Post()
  create(@Body() user : {}) {
    return user
  }


  @Patch(':id')
  update(@Param('id') id: string, @Body() userUpdate: {}) {
    return {id, ...userUpdate};
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return {id};
  }
}
