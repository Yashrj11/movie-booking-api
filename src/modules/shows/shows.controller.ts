/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ShowsService } from './shows.service';
import { CreateShowDto } from './create-show.dto';

@Controller('shows')
export class ShowsController {


constructor(private readonly showsService:ShowsService){}


@Post()

create(@Body() data:CreateShowDto ){

    return this.showsService.create(data);
}

@Get()

findAll(){

    return this.showsService.findAll();
}



@Get(':id')

findOne( @Param('id')id:string){

    return this.showsService.findOne(+id);
}


}
