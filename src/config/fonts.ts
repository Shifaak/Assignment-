import { DM_Sans, Figtree, Urbanist } from "next/font/google";

const figtree = Figtree({ subsets: ["latin"], display: "swap", variable: "--font-figtree" });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-dm-sans" });
const urbanist = Urbanist({ subsets: ["latin"], display: "swap", variable: "--font-urbanist" });

export const siteFonts = [figtree, dmSans, urbanist].map((font) => font.variable).join(" ");
