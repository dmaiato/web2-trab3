import { User } from "../../domain/entities/user";
export class PrismaUserRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        const createdUser = this.prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: data.password,
            },
        });
        const user = await createdUser;
        return new User(user.id, user.email, user.name, user.password, user.created_at);
    }
    async findByEmail(email) {
        const data = await this.prisma.user.findUnique({ where: { email } });
        if (!data)
            return null;
        return new User(data.id, data.email, data.name, data.password, data.created_at);
    }
}
