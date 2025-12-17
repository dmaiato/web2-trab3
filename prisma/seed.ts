import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const categories = [
    { name: "Java", slug: "java" },
    { name: "TypeScript", slug: "typescript" },
    { name: "Databases", slug: "databases" },
    { name: "C++", slug: "cpp" },
  ];

  for (const category of categories) {
    try {
      await prisma.category.upsert({
        where: { slug: category.slug },
        update: {},
        create: category,
      });
    } catch (error) {
      console.log("Error creating seeds");
    }
  }

  console.log("\nSeeding finished.");
}

main()
  .catch((e) => {
    console.error("Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
