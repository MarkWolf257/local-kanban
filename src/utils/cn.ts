// utils/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn - Combines class names with conditional logic and resolves Tailwind conflicts.
 *
 * @param inputs - Any number of class name values (strings, arrays, objects)
 * @returns A single merged class name string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs));
}
