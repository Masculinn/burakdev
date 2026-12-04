import { TransitionLink } from "@/components/transition-link";
import { getBlogPostMotion } from "@/constants/blog-post-motion.config";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import type { BlogPostSummary } from "@/interfaces";
import { ArrowUpRightIcon } from "lucide-react";
import { MotionText } from "motion-provider";
import { buttonVariants } from "../ui/button";
import { Card } from "../ui/card";
import { BlogCard } from "./posts/card";

function Recommendation({ posts }: { posts: BlogPostSummary[] }) {
  if (posts.length === 0) return null;
  return (
    <section className="w-full h-auto my-6 md:px-8">
      <MotionText
        {...getBlogPostMotion("recommendation")}
        wrapperClassName="font-bold tracking-tighter max-w-2xl text-shadow-2xs text-4xl md:text-5xl md:pt-12 md:pb-8 pt-6 pb-8 z-10"
      >
        Continue reading.
      </MotionText>
      <div className="w-full h-max relative scrollbar-custom overflow-x-scroll overflow-y-hidden">
        <div className="flex md:flex-row flex-col gap-4 w-full">
          {posts.map((post) => (
            <BlogCard key={post.id} {...post} />
          ))}
          <PromoCard />
        </div>
      </div>
    </section>
  );
}

function PromoCard() {
  const isReducedMotion = usePrefersReducedMotion();
  if (isReducedMotion) return null;

  return (
    <Card className="md:max-h-100 shrink-0 md:h-auto h-60 py-0 bg-bg md:w-96 w-full items-center justify-center flex relative overflow-hidden md:mt-0 mt-8">
      <div className="size-full bg-linear-to-b from-background to-background/50 items-center justify-center flex flex-col text-center ">
        <TransitionLink
          href="/blogs"
          aria-label="View all posts"
          className={buttonVariants({
            size: "lg",
            variant: "outline",
            className: "z-50 mt-3",
          })}
        >
          <span>View All Posts</span> <ArrowUpRightIcon />
        </TransitionLink>
      </div>
    </Card>
  );
}
export default Recommendation;
