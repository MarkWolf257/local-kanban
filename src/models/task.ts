export interface KanbanTask {
  priority: "low" | "medium" | "high";
  title: string;
  description: string;
  createdAt: number;
}
