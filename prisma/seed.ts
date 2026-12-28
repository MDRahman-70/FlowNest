import bcrypt from "bcryptjs";
import { PrismaClient, Priority, ProjectStatus, WorkspaceRole } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  const passwordHash = await bcrypt.hash("Demo123!", 12);
  const users = await Promise.all(
    Array.from({ length: 8 }, async (_, index) =>
      prisma.user.upsert({
        where: { email: `demo${index + 1}@flownest.local` },
        update: {},
        create: {
          name: `Demo User ${index + 1}`,
          email: `demo${index + 1}@flownest.local`,
          emailVerified: new Date(),
          passwordHash,
        },
      }),
    ),
  );

  const firstWorkspace = await prisma.workspace.upsert({
    where: { id: "seed-workspace-one" },
    update: {},
    create: { id: "seed-workspace-one", name: "Northstar Studio" },
  });

  const secondWorkspace = await prisma.workspace.upsert({
    where: { id: "seed-workspace-two" },
    update: {},
    create: { id: "seed-workspace-two", name: "Launch Lab" },
  });

  for (const [index, user] of users.entries()) {
    const role: WorkspaceRole =
      index === 0 ? "OWNER" : index < 3 ? "MANAGER" : index < 7 ? "MEMBER" : "VIEWER";
    await prisma.membership.upsert({
      where: {
        workspaceId_userId: {
          workspaceId: firstWorkspace.id,
          userId: user.id,
        },
      },
      update: { role },
      create: { workspaceId: firstWorkspace.id, userId: user.id, role },
    });
  }

  await prisma.membership.upsert({
    where: { workspaceId_userId: { workspaceId: secondWorkspace.id, userId: users[0].id } },
    update: { role: "OWNER" },
    create: { workspaceId: secondWorkspace.id, userId: users[0].id, role: "OWNER" },
  });

  const projectSpecs = [
    { workspaceId: firstWorkspace.id, name: "Website Relaunch", key: "WEB" },
    { workspaceId: firstWorkspace.id, name: "Mobile App", key: "APP" },
    { workspaceId: secondWorkspace.id, name: "Summer Campaign", key: "MKT" },
    { workspaceId: secondWorkspace.id, name: "Community Event", key: "EVT" },
  ];

  for (const [projectIndex, spec] of projectSpecs.entries()) {
    const project = await prisma.project.upsert({
      where: { workspaceId_key: { workspaceId: spec.workspaceId, key: spec.key } },
      update: {},
      create: {
        workspaceId: spec.workspaceId,
        name: spec.name,
        key: spec.key,
        templateKey: ["software", "software", "marketing", "event"][projectIndex],
        status: projectIndex === 3 ? ProjectStatus.PLANNED : ProjectStatus.ACTIVE,
      },
    });

    const columnNames = ["Backlog", "In Progress", "Review", "Done"];
    const columns = [];
    for (const [columnIndex, name] of columnNames.entries()) {
      const column = await prisma.column.upsert({
        where: { projectId_name: { projectId: project.id, name } },
        update: {},
        create: { projectId: project.id, name, position: (columnIndex + 1) * 1024 },
      });
      columns.push(column);
    }

    for (let taskIndex = 0; taskIndex < 30; taskIndex++) {
      const column = columns[(taskIndex + projectIndex) % columns.length];
      const assignee = users[(taskIndex + projectIndex) % 7];
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + ((taskIndex % 21) - 7));
      await prisma.task.create({
        data: {
          workspaceId: spec.workspaceId,
          projectId: project.id,
          columnId: column.id,
          creatorId: users[0].id,
          assigneeId: assignee.id,
          title: `${spec.key} task ${taskIndex + 1}`,
          description: `Seed task ${taskIndex + 1} for ${spec.name}.`,
          priority: (["LOW", "MEDIUM", "HIGH", "URGENT"] as Priority[])[taskIndex % 4],
          dueDate,
          position: (taskIndex + 1) * 1024,
        },
      });
    }
  }

  console.log("Seed completed: 2 workspaces, 8 users, 4 projects, 120 tasks.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
