"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const config_1 = require("@nestjs/config");
const bcrypt = require("bcrypt");
const user_entity_1 = require("../users/user.entity");
const user_role_enum_1 = require("../users/user-role.enum");
const jwt_1 = require("@nestjs/jwt");
let AuthService = class AuthService {
    usersRepo;
    cfg;
    jwtService;
    constructor(usersRepo, cfg, jwtService) {
        this.usersRepo = usersRepo;
        this.cfg = cfg;
        this.jwtService = jwtService;
    }
    async register(email, plainPassword) {
        const rounds = Number(this.cfg.get('BCRYPT_COST') ?? '12');
        const passwordHash = await bcrypt.hash(plainPassword, rounds);
        const countUsers = await this.usersRepo.count();
        const role = countUsers === 0 ? user_role_enum_1.UserRole.ADMIN : user_role_enum_1.UserRole.USER;
        const entity = this.usersRepo.create({
            email: email.trim().toLowerCase(),
            passwordHash,
            role,
        });
        await this.usersRepo.save(entity);
        return { id: entity.id, email: entity.email, role: entity.role };
    }
    async login(email, plainPassword) {
        const user = await this.usersRepo
            .createQueryBuilder('u')
            .addSelect('u.passwordHash')
            .where('u.email = :email', { email: email.trim().toLowerCase() })
            .getOne();
        if (!user)
            throw new common_1.UnauthorizedException('Credenciales Invalidas');
        const ok = await bcrypt.compare(plainPassword, user.passwordHash);
        if (!ok)
            throw new common_1.UnauthorizedException('Credenciales Invalidas');
        const access_token = this.jwtService.sign({
            sub: user.id,
            role: user.role,
        });
        return { access_token };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        config_1.ConfigService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map