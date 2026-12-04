import Banner from "@/components/blogs/banner";
import BlogFilter from "@/components/blogs/filter";
import BlogPosts from "@/components/blogs/posts";
import initialBlogContext from "@/constants/blog.config";
import type { BlogPostSummary, Tag } from "@/interfaces";
import { isProd } from "@/lib/env";
import BlogPostProvider from "@/providers/blog-post-provider";
import clientService from "@/utils/db";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";

interface PageProps {
  posts: BlogPostSummary[];
  tags: Tag[];
}

const fallback = {
  props: { posts: [], tags: initialBlogContext.tags },
} satisfies { props: PageProps };

export const getStaticProps = (async () => {
  try {
    const { data, error } = (await clientService()
      .from("blog_posts")
      .select(
        "id, title, tags, description, banner_image, published_at, level",
      )) as {
      data: BlogPostSummary[] | null;
      error: unknown;
    };

    if (error) throw error;
    if (data && data.length > 0) {
      const uniqueTags = new Set(
        data.flatMap(({ tags }) => tags).filter(Boolean),
      ) as unknown as Tag[];

      return {
        props: { posts: data, tags: ["all", ...uniqueTags] },
      };
    }
    return fallback;
  } catch (error) {
    if (!isProd()) {
      console.error(
        `[blogs/getStaticProps]: Error fetching blog posts: ${error}`,
      );
    }
    return fallback;
  }
}) satisfies GetStaticProps<PageProps>;

export default function BlogsPage({
  posts,
  tags,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>Javascript Sessions | Articles by Burak Bilen</title>
        <meta
          name="description"
          content="javascript_sessions is a collection of my articles where I share my programming knowledge with practical examples and insights — widely."
        />
        <meta name="og:title" content="javascript_sessions" />
        <meta
          name="og:description"
          content="javascript_sessions is a collection of my articles where I share my programming knowledge with practical examples and insights — widely."
        />
      </Head>
      <section>
        <Banner />
        <BlogPostProvider initialTags={tags}>
          <BlogFilter />
          <BlogPosts posts={posts} />
        </BlogPostProvider>
      </section>
    </>
  );
}
