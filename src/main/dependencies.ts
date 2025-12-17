import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import { PrismaCategoryRepository } from "../infra/repositories/prisma-category.repository";
import { ListCategoriesUseCase } from "../application/use-cases/category/list-categories-use-case";
import { PrismaUserRepository } from "../infra/repositories/prisma-user.repository";
import { JwtTokenService } from "../infra/auth/jwt-token-service";
import { LoginUseCase } from "../application/use-cases/auth/login-use-case";
import { RegisterUseCase } from "../application/use-cases/auth/register-use-case";
import { PrismaPollRepository } from "../infra/repositories/prisma-poll.repository";
import { CreatePollUseCase } from "../application/use-cases/poll/create-poll-use-case";
import { ClosePollsUseCase } from "../application/use-cases/poll/close-polls-use-case";
import { GetPollDetailsUseCase } from "../application/use-cases/poll/get-poll-details-use-case";
import { ExtendPollsUseCase } from "../application/use-cases/poll/extend-polls-use-case";
import { PrismaVoteRepository } from "../infra/repositories/prisma-vote.repository";
import { CreateVoteUseCase } from "../application/use-cases/vote/create-vote-use-case";
import { GetPollResultsUseCase } from "../application/use-cases/poll/get-polls-result";
import { GetUserCreatedPollsUseCase } from "../application/use-cases/user/get-user-created-polls-use-case";
import { GetUserVotedPollsUseCase } from "../application/use-cases/user/get-user-voted-polls-use-case";
import { ListPollsUseCase } from "../application/use-cases/poll/list-polls-use-case";
import { GeneratePollQRCodeUseCase } from "../application/use-cases/poll/generate-poll-qRCode-use-case";
import { AuthController } from "../interface/http/controllers/auth-controller";
import { PollController } from "../interface/http/controllers/poll-controller";
import { UserController } from "../interface/http/controllers/user-controller";
import { VoteController } from "../interface/http/controllers/vote-controller";
import { CategoryController } from "../interface/http/controllers/category-controller";
import { AuthMiddleware } from "../interface/http/middlewares/auth-middleware";
import { prisma } from "../infra/database/prisma";

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET não está definido nas variáveis de ambiente");
}

// Repositories
const usersRepo = new PrismaUserRepository(prisma);
const pollsRepo = new PrismaPollRepository(prisma);
const voteRepo = new PrismaVoteRepository(prisma);
const categoryRepo = new PrismaCategoryRepository(prisma);

// Services
const tokenService = new JwtTokenService(process.env.JWT_SECRET);

// Use Cases
const loginUseCase = new LoginUseCase(usersRepo, tokenService);
const registerUseCase = new RegisterUseCase(usersRepo);
const createPollUseCase = new CreatePollUseCase(pollsRepo);
const closePollUseCase = new ClosePollsUseCase(pollsRepo);
const getPollDetailsUseCase = new GetPollDetailsUseCase(pollsRepo);
const extendPollUseCase = new ExtendPollsUseCase(pollsRepo);
const getPollResultsUseCase = new GetPollResultsUseCase(pollsRepo, voteRepo);
const listPollsUseCase = new ListPollsUseCase(pollsRepo);
const createVoteUseCase = new CreateVoteUseCase(voteRepo, pollsRepo);
const generatePollQRCodeUseCase = new GeneratePollQRCodeUseCase(pollsRepo);
const getUserCreatedPollsUseCase = new GetUserCreatedPollsUseCase(pollsRepo);
const getUserVotedPollsUseCase = new GetUserVotedPollsUseCase(
  voteRepo,
);
const listCategoriesUseCase = new ListCategoriesUseCase(categoryRepo);

// Controllers
const authController = new AuthController(registerUseCase, loginUseCase);
const pollController = new PollController(
  createPollUseCase,
  closePollUseCase,
  getPollDetailsUseCase,
  extendPollUseCase,
  getPollResultsUseCase,
  listPollsUseCase,
  generatePollQRCodeUseCase
);
const userController = new UserController(
  getUserCreatedPollsUseCase,
  getUserVotedPollsUseCase
);
const voteController = new VoteController(createVoteUseCase);
const categoryController = new CategoryController(listCategoriesUseCase);

// Middleware
const authMiddleware = new AuthMiddleware(tokenService);

export const dependencies = {
  prisma,
  authController,
  pollController,
  userController,
  voteController,
  categoryController,
  authMiddleware,
  listCategoriesUseCase,
};