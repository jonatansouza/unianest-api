import { Body, Controller, Get, Post } from '@nestjs/common';
import { EncryptService } from 'src/auth/encrypt.service';
import { CreateUserDto } from './create-user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(
        private userService: UsersService,
        private encryptService: EncryptService    
    ) {
    }

    @Post()
    async create(@Body() createUserDto: CreateUserDto) {
        createUserDto.password = await this.encryptService.hash(createUserDto.password);
        this.userService.create(createUserDto);
    }

    @Get()
    async findAll() {
        return this.userService.findAll();
    }   
}

