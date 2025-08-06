/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './create-user.dto';

@Controller('users')
export class UsersController {

constructor(private readonly userService:UsersService){}

@Post()

create(@Body()data:CreateUserDto){

    return this.userService.create(data);
}

@Get()
findAll(){

    return this.userService.findAll();
}


@Get(':id')
findOne(@Param('id')id:string){


    return this.userService.findOne(+id)
}





}
