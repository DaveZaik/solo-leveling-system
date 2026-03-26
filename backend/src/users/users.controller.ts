import { Body,Post, Controller } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private userService: UsersService){}

    @Post()
    create(@Body() body: {username: string; email: string; password: string})
    {
        return this.userService.create(body);
    }
}
