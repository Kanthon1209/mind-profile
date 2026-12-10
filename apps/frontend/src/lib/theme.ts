import type { ThemeColor } from "@/lib/types";

export const themeMap: Record<
  ThemeColor,
  { bar: string; text: string; bg: string; border: string; badge: string }
> = {
  red: {
    bar: "bg-[#c8102e]",
    text: "text-[#c8102e]",
    bg: "bg-red-50",
    border: "border-[#c8102e]",
    badge: "bg-red-100 text-[#c8102e]",
  },
  blue: {
    bar: "bg-blue-600",
    text: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-600",
    badge: "bg-blue-100 text-blue-700",
  },
  orange: {
    bar: "bg-orange-500",
    text: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-500",
    badge: "bg-orange-100 text-orange-700",
  },
  purple: {
    bar: "bg-purple-600",
    text: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-600",
    badge: "bg-purple-100 text-purple-700",
  },
  green: {
    bar: "bg-emerald-600",
    text: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
  },
  pink: {
    bar: "bg-pink-500",
    text: "text-pink-600",
    bg: "bg-pink-50",
    border: "border-pink-500",
    badge: "bg-pink-100 text-pink-700",
  },
};