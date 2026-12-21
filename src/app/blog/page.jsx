import BlogHero from "@/components/blog/BlogHero";
import BlogGrid from "@/components/blog/BlogGrid";

export const metadata = {
  title: "Blog | Oyang India — Packaging & Printing Machine Insights",
  description:
    "Buying guides, industry trends and engineering insights on paper bag, nonwoven, pouch and printing machinery from Oyang India.",
  openGraph: {
    title: "Blog | Oyang India",
    description:
      "Buying guides, industry trends and engineering insights on packaging machinery.",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogGrid />
    </>
  );
}