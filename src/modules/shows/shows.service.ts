/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.services';
import { CreateShowDto } from './create-show.dto';

@Injectable()
export class ShowsService {

constructor(private prisma:PrismaService){}


create(data:CreateShowDto){


    return this.prisma.show.create({
        data,include:{movie:true},
    })
}


findAll(){

    return this.prisma.show.findMany({

        include:{movie:true}
    })
}


findOne(id:number){


    return this.prisma.show.findUnique({

        where:{id},
        include:{movie:true}
    })
}


}
