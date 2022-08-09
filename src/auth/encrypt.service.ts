import { Injectable } from "@nestjs/common";
import * as bcrypt from 'bcrypt';


@Injectable()
export class EncryptService {
    async compare(password, hash) {
        return await bcrypt.compare(password, hash);
    }
    
    async hash(password) {
        const saltOrRounds = 10;
        return await bcrypt.hash(password, saltOrRounds);
    }
}