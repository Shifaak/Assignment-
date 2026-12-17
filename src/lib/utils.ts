import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "micro",
            "tiny",
            "caption",
            "compact",
            "small",
            "medium",
            "body",
            "lead",
            "title",
            "subheading",
            "heading",
            "heading-lg",
            "display",
            "hero",
          ],
        },
      ],
    },
  },
});

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
