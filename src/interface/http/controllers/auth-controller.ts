import { FastifyReply, FastifyRequest } from "fastify";
import { LoginUseCase } from "../../../application/use-cases/auth/login-use-case";
import { loginUserSchema, registerUserSchema } from "../zod-schemas/zod-auth";
import { RegisterUseCase } from "../../../application/use-cases/auth/register-use-case";

export class AuthController {
  constructor(
    private readonly registerUseCase: RegisterUseCase,
    private readonly loginUseCase: LoginUseCase
  ) {}

  async register(request: FastifyRequest, reply: FastifyReply) {
    console.log("chegou");
    
    const body = registerUserSchema.parse(request.body);

    try {
      const result = await this.registerUseCase.execute({
        name: body.name,
        email: body.email,
        password: body.password,
      });

      return reply.status(201).send(result);
    } catch (err: any) {
      return reply.status(500).send({ message: err.message });
    }
  }

  async login(request: FastifyRequest, reply: FastifyReply) {
    const body = loginUserSchema.parse(request.body);

    try {
      const result = await this.loginUseCase.execute({
        email: body.email,
        password: body.password,
      });
      return reply.status(200).send(result);
    } catch (err: any) {
      return reply.status(401).send({ message: err.message });
    }
  }
}