import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Post, Param } from '@nestjs/common';
import { dateTimestampProvider } from 'rxjs/internal/scheduler/dateTimestampProvider';

@Controller('api')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get(':SecretKey')
  readData(@Param('SecretKey') SecretKey: string){
    return this.appService.readData(SecretKey);
  }

  @Post(':SecretKey/Displayname')
  writeData(@Param('SecretKey') SecretKey: string, @Param('Displayname') Displayname: string) {
    return this.appService.writeData(SecretKey, Displayname);
  }

}
