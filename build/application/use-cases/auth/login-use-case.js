import bcrypt from "bcrypt";
export class LoginUseCase {
    constructor(usersRepo, tokenService) {
        this.usersRepo = usersRepo;
        this.tokenService = tokenService;
    }
    async execute(data) {
        const user = await this.usersRepo.findByEmail(data.email);
        if (!user)
            throw new Error("Invalid credentials");
        const match = await bcrypt.compare(data.password, user.password);
        if (!match)
            throw new Error("Invalid credentials");
        const token = this.tokenService.generate({
            sub: user.id,
            email: user.email,
            name: user.name,
        });
        return {
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
            },
        };
    }
}
