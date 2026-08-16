import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// shadcn/ui bilesenlerinin kosullu Tailwind siniflarini guvenli bicimde birlestirir.
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export { cn };