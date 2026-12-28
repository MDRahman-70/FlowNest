import { describe, expect, it } from "vitest";
import { can } from "../../src/lib/permissions";

describe("workspace permissions", () => {
  it("allows an owner to manage the workspace", () => {
    expect(can("OWNER", "workspace.update")).toBe(true);
  });

  it("does not allow a viewer to create tasks", () => {
    expect(can("VIEWER", "task.create")).toBe(false);
  });

  it("allows a member to update tasks but not archive projects", () => {
    expect(can("MEMBER", "task.update")).toBe(true);
    expect(can("MEMBER", "project.archive")).toBe(false);
  });
});
