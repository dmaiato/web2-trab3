import { User } from "../entities/user";

export interface IUserRepository {

  create(user: {name: string; email: string; password: string;}): Promise<User>;

  findByEmail(email: string): Promise<User | null>;
}
