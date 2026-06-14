import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { UserEntity } from '../users/user.entity';
import { UserRole } from '../users/user-role.enum';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private readonly usersRepo;
    private readonly cfg;
    private readonly jwtService;
    constructor(usersRepo: Repository<UserEntity>, cfg: ConfigService, jwtService: JwtService);
    register(email: string, plainPassword: string): Promise<{
        id: string;
        email: string;
        role: UserRole;
    }>;
    login(email: string, plainPassword: string): Promise<{
        access_token: string;
    }>;
}
