/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.services';
import { CreateUserDto } from './create-user.dto';

@Injectable()
export class UsersService {

constructor (private prisma:PrismaService){}

create(data:CreateUserDto){


    return this.prisma.user.create({data})


}


findAll(){

    return this.prisma.user.findMany({

include:{bookings:true},

    })
}


findOne(id:number){

    return this.prisma.user.findUnique({

        where:{id},
        include:{bookings:true},
    })
}






}
