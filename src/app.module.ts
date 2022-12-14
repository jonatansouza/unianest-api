import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { DATABASE_CONNECTION } from './database.credentials';
import { PatientsController } from './patients/patients.controller';
import { PatientsModule } from './patients/patients.module';
import { AldreteController } from './rpa/aldrete.controller';
import { RpaModule } from './rpa/rpa.module';
import { UsersController } from './users/users.controller';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    MongooseModule.forRoot(DATABASE_CONNECTION.URI, {
      ...DATABASE_CONNECTION.parameters,
      autoIndex: true,
    }),
    AuthModule,
    UsersModule,
    PatientsModule,
    RpaModule,
  ],
  controllers: [
    AppController,
    UsersController,
    PatientsController,
    AldreteController,
  ],
  providers: [AppService],
})
export class AppModule {}
