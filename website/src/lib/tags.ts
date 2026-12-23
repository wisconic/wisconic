import { Bot, Construction, type LucideIcon } from "lucide-react";

export const POST_TAGS = [
  {
    id: "underconstruction",
    label: "under construction",
    shortLabel: "draft",
    icon: Construction,
  },
  {
    id: "slop",
    label: "slop ahead",
    shortLabel: "slop",
    icon: Bot,
  },
] as const satisfies ReadonlyArray<{
  id: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
}>;

export type PostTag = (typeof POST_TAGS)[number]["id"];

export function isPostTag(value: unknown): value is PostTag {
  return POST_TAGS.some((tag) => tag.id === value);
}

export function getTag(id: PostTag) {
  return POST_TAGS.find((tag) => tag.id === id);
}
