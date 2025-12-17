import bcrypt from "bcrypt";
export class RegisterUseCase {
    constructor(usersRepo) {
        this.usersRepo = usersRepo;
    }
    async execute(data) {
        const existingUser = await this.usersRepo.findByEmail(data.email);
        if (existingUser) {
            throw new Error("User already exists");
        }
        const passwordHash = await bcrypt.hash(data.password, 10);
        const newUser = await this.usersRepo.create({
            name: data.name,
            email: data.email,
            password: passwordHash,
        });
        return {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            creteadAt: newUser.createdAt,
        };
    }
}
