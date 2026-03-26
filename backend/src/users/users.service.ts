import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name) private userModel: Model<User>
    ){}

    async create( data:{ username: string; email: string; password: string}) {
        const passwordHash = await bcrypt.hash(data.password, 10);
         const user = new this.userModel({
            username:data.username,
            email: data.email,
            passwordHash: passwordHash,
        });
        return user.save();
    }
}