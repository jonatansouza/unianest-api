import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './entities/user.schema';
import { EncryptService } from 'src/auth/encrypt.service';
import { AllowedUser, AllowedUserSchema } from './entities/allowed-user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: AllowedUser.name, schema: AllowedUserSchema },
    ]),
  ],
  providers: [UsersService, EncryptService],
  exports: [UsersService],
})
export class UsersModule {}
