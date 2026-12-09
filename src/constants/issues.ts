export type IssueStatus = "todo" | "inProgress" | "done";

export type IssuePriority = "low" | "medium" | "high";

export interface Issue {
  id: string;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  createdAt: string;
}

export type CreateIssueInput = Omit<Issue, "id" | "createdAt">;

export type UpdateIssueInput = Partial<CreateIssueInput>;
