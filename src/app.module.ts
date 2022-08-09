import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersController } from './users/users.controller';
import { AuthModule } from './auth/auth.module';
import { AuthService } from './auth/auth.service';
import { UsersModule } from './users/users.module';
import { MongooseModule } from '@nestjs/mongoose';
import { DATABASE_CONNECTION } from './database.credentials';

@Module({
  imports: [ 
    MongooseModule.forRoot(DATABASE_CONNECTION.URI, {
      ...DATABASE_CONNECTION.parameters  
    }),
    AuthModule,
    UsersModule],
  controllers: [AppController, UsersController],
  providers: [
    AppService
  ],
})
export class AppModule {}
