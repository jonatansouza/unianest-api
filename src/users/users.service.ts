import { Inject, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { CreateUserDto } from './create-user.dto';
import { User } from './user.interface';

@Injectable()
export class UsersService {
    constructor(
        @Inject('USER_MODEL') private userModel: Model<User>
    ) {
    
    }

    async create(createUserDto: CreateUserDto): Promise<User> {
        const createdCat = new this.userModel(createUserDto);
        return createdCat.save();
    }

    async findAll(): Promise<User[]> {
        return this.userModel.find().exec();
    }
}
