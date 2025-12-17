export class AuthMiddleware {
    constructor(tokenService) {
        this.tokenService = tokenService;
    }
    async handle(request, reply) {
        try {
            const authHeader = request.headers.authorization;
            if (!authHeader) {
                return reply.status(401).send({ message: "Token not provided" });
            }
            const [, token] = authHeader.split(" ");
            if (!token) {
                return reply.status(401).send({ message: "Token malformed" });
            }
            const decoded = this.tokenService.verify(token);
            request.user = decoded;
            return;
        }
        catch (error) {
            return reply.status(401).send({ message: "Invalid token" });
        }
    }
}
