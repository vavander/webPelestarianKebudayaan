import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SALT_ROUNDS = 12;

// Accounts to provision. Passwords are hashed with bcrypt before insert.
// NOTE: change these credentials before any production deployment.
const SEED_USERS = [
  {
    fullName: "Super Admin",
    email: "superadmin@example.com",
    password: "SuperAdmin123!",
    role: Role.SUPER_USER,
    officeName: "Dinas Kebudayaan dan Pariwisata",
  },
  {
    fullName: "Admin",
    email: "admin@example.com",
    password: "Admin123!",
    role: Role.ADMIN,
    officeName: "Dinas Kebudayaan dan Pariwisata",
  },
] as const;

async function main() {
  for (const u of SEED_USERS) {
    const passwordHash = await bcrypt.hash(u.password, SALT_ROUNDS);

    // Idempotent: re-running keeps the account and refreshes the hash/role.
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: {
        fullName: u.fullName,
        passwordHash,
        role: u.role,
        officeName: u.officeName,
        isActive: true,
      },
      create: {
        fullName: u.fullName,
        email: u.email,
        passwordHash,
        role: u.role,
        officeName: u.officeName,
        isActive: true,
      },
    });

    console.log(`✔ ${user.role.padEnd(10)} ready: ${user.email}`);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Seed failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
