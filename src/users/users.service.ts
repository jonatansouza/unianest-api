import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EncryptService } from 'src/auth/encrypt.service';
import { Role } from 'src/auth/role.enum';
import { CreateUserDto } from './create-user.dto';
import { User, UserDocument } from './entities/user.schema';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
        private encryptService: EncryptService
    ) {

    }

    async create(createUserDto: CreateUserDto): Promise<User> {
        const created = new this.userModel(createUserDto);
        created.password = await this.encryptService.hash(createUserDto.password);
        created.roles = [Role.User]
        return created.save();
    }

    async findAll(): Promise<User[]> {
        return this.userModel.find().exec();
    }

    async findByEmail(email: string): Promise<User> {
        return this.userModel.findOne({
            email
        }).exec();
    }

    async createAdmins() {
        const existing = await this.findByEmail('admin@unianest.com');
        if (existing)
            return;

        const created = new this.userModel();
        created.name = 'Admin'
        created.email = 'admin@unianest.com'
        created.password = await this.encryptService.hash('UniAn3st@');
        created.roles = [Role.User, Role.Admin]
        return created.save();
    }
}
