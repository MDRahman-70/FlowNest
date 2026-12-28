import type { WorkspaceRole } from "@prisma/client";

export type PermissionAction =
  | "workspace.view"
  | "workspace.update"
  | "workspace.delete"
  | "workspace.invite"
  | "workspace.members.change"
  | "project.view"
  | "project.create"
  | "project.update"
  | "project.archive"
  | "project.delete"
  | "task.view"
  | "task.create"
  | "task.update"
  | "task.move"
  | "task.assign"
  | "task.delete"
  | "comment.create"
  | "comment.update"
  | "comment.delete"
  | "attachment.upload"
  | "attachment.download"
  | "attachment.delete"
  | "ai.generate";

export type PermissionResource = {
  workspaceId: string;
  ownerId?: string;
  ownerUserId?: string;
};

const rolePermissions: Record<WorkspaceRole, PermissionAction[]> = {
  OWNER: [
    "workspace.view", "workspace.update", "workspace.delete", "workspace.invite",
    "workspace.members.change", "project.view", "project.create", "project.update",
    "project.archive", "project.delete", "task.view", "task.create", "task.update",
    "task.move", "task.assign", "task.delete", "comment.create", "comment.update",
    "comment.delete", "attachment.upload", "attachment.download", "attachment.delete",
    "ai.generate",
  ],
  MANAGER: [
    "workspace.view", "workspace.update", "workspace.invite", "workspace.members.change",
    "project.view", "project.create", "project.update", "project.archive",
    "task.view", "task.create", "task.update", "task.move", "task.assign", "task.delete",
    "comment.create", "comment.update", "comment.delete", "attachment.upload",
    "attachment.download", "attachment.delete", "ai.generate",
  ],
  MEMBER: [
    "workspace.view", "project.view", "task.view", "task.create", "task.update",
    "task.move", "task.assign", "comment.create", "comment.update", "comment.delete",
    "attachment.upload", "attachment.download", "ai.generate",
  ],
  VIEWER: [
    "workspace.view", "project.view", "task.view", "comment.create",
    "attachment.download",
  ],
};

export function can(role: WorkspaceRole, action: PermissionAction): boolean {
  return rolePermissions[role].includes(action);
}
