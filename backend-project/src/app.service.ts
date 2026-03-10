import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity';
import { dateTimestampProvider } from 'rxjs/internal/scheduler/dateTimestampProvider';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>
  ) {};

  async onModuleInit() {
    await this.userRepository.save({ SecretKey: 'KEY_READ'})
  }

  async readData(SecretKey: string){
    const data = await this.userRepository.findOne({ where: { SecretKey : SecretKey  }});
    return data ? data.SecretKey : null
  }

  async writeData(SecretKey: string ,Displayname: string){
    return this.userRepository.save({SecretKey : SecretKey, Displayname : Displayname});
  }
}


