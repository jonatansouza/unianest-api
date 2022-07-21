import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database.module';
import { usersProviders } from './providers/users.providers';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/users.service';

@Module({
  imports: [DatabaseModule],
  controllers: [AppController, UsersController],
  providers: [
    AppService, 
    UsersService,
    ...usersProviders
  ],
})
export class AppModule {}
