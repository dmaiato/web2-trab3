import { loginUserSchema, registerUserSchema } from "../zod-schemas/zod-auth";
export class AuthController {
    constructor(registerUseCase, loginUseCase) {
        this.registerUseCase = registerUseCase;
        this.loginUseCase = loginUseCase;
    }
    async register(request, reply) {
        const body = registerUserSchema.parse(request.body);
        try {
            const result = await this.registerUseCase.execute({
                name: body.name,
                email: body.email,
                password: body.password,
            });
            return reply.status(201).send(result);
        }
        catch (err) {
            return reply.status(401).send({ message: err.message });
        }
    }
    async login(request, reply) {
        const body = loginUserSchema.parse(request.body);
        try {
            const result = await this.loginUseCase.execute({
                email: body.email,
                password: body.password,
            });
            return reply.status(200).send(result);
        }
        catch (err) {
            return reply.status(401).send({ message: err.message });
        }
    }
}
