import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository  } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UserEntity } from '../users/user.entity';
import { UserRole } from '../users/user-role.enum';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(UserEntity)
        private readonly usersRepo: Repository<UserEntity>,
        private readonly cfg: ConfigService,
        private readonly jwtService: JwtService,
    ) {}

    async register(email: string, plainPassword: string) {
        const rounds = Number(this.cfg.get<string>('BCRYPT_COST') ?? '12');
        const passwordHash = await bcrypt.hash(plainPassword, rounds);

        const countUsers = await this.usersRepo.count();
        const role = countUsers === 0 ? UserRole.ADMIN : UserRole.USER;

        const entity = this.usersRepo.create({
            email: email.trim().toLowerCase(),
            passwordHash,
            role,
        });

        await this.usersRepo.save(entity);

        return { id: entity.id, email: entity.email, role: entity.role };
    }

    async login(email:string, plainPassword: string) {
        const user = await this.usersRepo
        .createQueryBuilder('u')
        .addSelect('u.passwordHash')
        .where('u.email = :email', { email: email. trim().toLowerCase() })
        .getOne();

        if (!user) throw new UnauthorizedException('Credenciales Invalidas');

        const ok = await bcrypt.compare(plainPassword, user.passwordHash);
        if (!ok) throw new UnauthorizedException('Credenciales Invalidas');

        const access_token = this.jwtService.sign({
            sub: user.id,
            role: user.role,
        });

        return { access_token };
    }
}