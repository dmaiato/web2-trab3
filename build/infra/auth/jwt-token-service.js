import jwt from "jsonwebtoken";
export class JwtTokenService {
    constructor(secret) {
        this.secret = secret;
    }
    generate(payload) {
        return jwt.sign(payload, this.secret, {
            expiresIn: "7d",
        });
    }
    verify(token) {
        try {
            return jwt.verify(token, this.secret);
        }
        catch (error) {
            throw new Error("Invalid token");
        }
    }
}
