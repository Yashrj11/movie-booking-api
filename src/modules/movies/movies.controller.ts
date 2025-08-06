import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { MoviesService } from './movies.service';
/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('movies')
export class MoviesController {

constructor(private readonly moviesService:MoviesService){}


@Post()
create(@Body() data:CreateMovieDto){


    return this.moviesService.create(data);
}


@Get()


    findAll(){


        return this.moviesService.findAll()
    }




@Get(':id')

findOne(@Param('id')id:string){

    return this.moviesService.findOne(+id);
}



@Put(':id')

update(@Param('id')id:string, @Body() data:UpdateMovieDto){

    return this.moviesService.update(+id,data);
}


@Delete(':id')

remove(@Param('id')id:string){

    return this.moviesService.remove(+id);
}


}
