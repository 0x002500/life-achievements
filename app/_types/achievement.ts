export type Achievement = {
  id: string;
  title: string;
  description: string;
  parentId: string | null;
  icon?: string;
  completed?: boolean;
};
