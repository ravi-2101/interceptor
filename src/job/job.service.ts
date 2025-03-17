import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class JobService{
    constructor(private readonly configService : ConfigService){
       const port =  this.configService.get('PORT');
       const database_url =  this.configService.get('DATABASE_URL');
       const databaseName =  this.configService.get('DATABASE_NAME',"ravi");
       const userName =  this.configService.get('USERNAME');

    //    console.log(port);
    //    console.log(database_url);
    //    console.log(userName);
    //    console.log(databaseName);
       
    }
}