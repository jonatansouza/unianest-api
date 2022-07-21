export interface User extends Document {
    name: string;
    email: string;
    password: string;
    passwordHash: string;
    role: string;
}
