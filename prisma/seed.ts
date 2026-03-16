import { PrismaClient, BoardColumnType, SocialPlatform, WorkspaceRole } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash("ChangeMe123!", 10);
  const user = await prisma.user.upsert({
    where: { email: "owner@agentboard.local" },
    update: {},
    create: { email: "owner@agentboard.local", name: "Owner", passwordHash },
  });

  const workspace = await prisma.workspace.create({
    data: {
      name: "Demo Workspace",
      members: { create: { userId: user.id, role: WorkspaceRole.OWNER } },
      competitorAccounts: {
        create: [
          {
            name: "Resto Norte",
            platform: SocialPlatform.INSTAGRAM,
            handle: "@restonorte",
            url: "https://instagram.com/restonorte",
            category: "restaurante",
          },
        ],
      },
      boards: {
        create: {
          name: "Main board",
          columns: {
            create: Object.values(BoardColumnType).map((type, index) => ({
              type,
              title: type.replaceAll("_", " "),
              position: index,
            })),
          },
        },
      },
    },
  });

  console.info(`Seed completed for workspace ${workspace.name}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
