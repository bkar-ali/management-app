import { prisma } from "./prisma.js";
import { resetSequences } from "./resetSequences.js";

resetSequences(prisma)
  .then(() => console.log("Id counters updated"))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
