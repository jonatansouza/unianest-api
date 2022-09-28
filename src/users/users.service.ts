import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EncryptService } from 'src/auth/encrypt.service';
import { Role } from 'src/auth/role.enum';
import { CreateAllowedUserDto } from './create-allowed-user.dto';
import {
  AllowedUser,
  AllowedUserDocument,
} from './entities/allowed-user.schema';
import { User, UserDocument } from './entities/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
    @InjectModel(AllowedUser.name)
    private readonly allowedUserModel: Model<AllowedUserDocument>,
    private encryptService: EncryptService,
  ) {}

  async create(createUserDto: CreateAllowedUserDto): Promise<User> {
    const existing = await this.findByEmail(createUserDto.email);
    if (existing) {
      return Promise.reject({
        message: 'Usuário ja existe',
      });
    }
    const allowed = await this.findAllAllowed();
    if (
      !allowed.some(
        (e) =>
          e.identity == createUserDto.identity &&
          e.email == createUserDto.email,
      )
    ) {
      return Promise.reject({
        message: 'Usuário não autorizado',
      });
    }
    const created = new this.userModel(createUserDto);
    created.password = await this.encryptService.hash(createUserDto.password);
    created.roles = [Role.User];
    return created.save();
  }

  async findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }

  async findByEmail(email: string): Promise<User> {
    return this.userModel
      .findOne({
        email,
      })
      .exec();
  }

  async findByIdentity(identity: string): Promise<User> {
    return this.userModel
      .findOne({
        identity,
      })
      .exec();
  }

  async findById(id: string): Promise<User> {
    return this.userModel.findById(id).exec();
  }

  async createAllowed(
    createUserDto: CreateAllowedUserDto,
  ): Promise<AllowedUser> {
    const created = new this.allowedUserModel(createUserDto);
    return created.save();
  }

  async findAllAllowed(): Promise<AllowedUser[]> {
    return this.allowedUserModel.find().exec();
  }

  async createAdmins() {
    const existing = await this.findByEmail('admin@unianest.com');
    if (existing) return;

    const created = new this.userModel();
    created.name = 'Admin';
    created.identity = 'admin@unianest.com';
    created.email = 'admin@unianest.com';
    created.password = await this.encryptService.hash('UniAn3st@');
    created.roles = [Role.User, Role.Admin];
    return created.save();
  }

  async updatePassword(_id: string, cleanPassword: string) {
    const password = await this.encryptService.hash(cleanPassword);
    return this.userModel
      .findOneAndUpdate(
        { _id },
        {
          password,
        },
      )
      .exec();
  }
}
