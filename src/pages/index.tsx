import CtaSkeleton from "@/components/cta-skeleton";
import Timeline from "@/components/timeline";
import dynamic from "next/dynamic";
import Head from "next/head";
import Link from "next/link";

const Cta = dynamic(() => import("@/components/cta"), {
  ssr: false,
  loading: () => <CtaSkeleton />,
});

export default function Home() {
  return (
    <>
      <Head>
        <title>Home | Burak Bilen</title>
        <meta
          name="description"
          content="Software engineer Burak Bilen's Portfolio Web Application."
        />
        <meta property="og:title" content="Home | Burak Bilen" />
        <meta property="og:site_name" content="burakdev" />
        <meta
          property="og:description"
          content="Software engineer Burak Bilen's Portfolio Web Application."
        />
      </Head>
      <div>
        <div className="max-w-3xl">
          <p className="text-start leading-relaxed inline text-blog-muted">
            Hi 👋 I&apos;m a full-stack software engineer based in Warsaw with
            5+ years of experience delivering production-grade web solutions
            across fast-paced industries using TDD and agile methodologies.
            I&apos;m also the creator of{" "}
            <Link
              href="https://motionprovider.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blog-muted font-bold tracking-tighter hover:text-primary transition-colors underline-offset-[3px]"
            >
              Motion Provider
            </Link>
            , an{" "}
            <Link
              href="https://github.com/Motion-Provider"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blog-muted font-semibold tracking-tighter hover:text-primary transition-colors underline-offset-[3px]"
            >
              open-source animation library
            </Link>{" "}
            for React and the web, powered by the Web Animations API with zero
            dependencies. You can explore its capabilities through the{" "}
            <Link
              href="https://docs.motionprovider.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blog-muted font-semibold tracking-tighter hover:text-primary transition-colors underline-offset-[3px]"
            >
              Motion Provider Documentation
            </Link>{" "}
            or experiment with animations in real time using{" "}
            <Link
              href="https://playground.motionprovider.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blog-muted font-semibold tracking-tighter hover:text-primary transition-colors underline-offset-[3px]"
            >
              Motion Playground
            </Link>
            .
          </p>
          <p className="text-start leading-relaxed text-blog-muted pt-2">
            Over the years, I&apos;ve dedicated myself to building clean,
            reliable codebases and intuitive interfaces that align with project
            requirements and business goals.
          </p>
          <p className="text-start leading-relaxed text-blog-muted pt-2">
            I&apos;ve worked at{" "}
            <Link
              href="https://atlanticvalleypartners.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blog-muted font-semibold tracking-tighter hover:text-primary transition-colors underline-offset-[3px]"
            >
              Atlantic
            </Link>{" "}
            and{" "}
            <Link
              href="https://www.edmbilisim.com.tr/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blog-muted font-semibold tracking-tighter hover:text-primary transition-colors underline-offset-[3px]"
            >
              EDM
            </Link>
            . Today, I maintain Motion Provider and build an agentic
            web-scraping pipeline.{" "}
            <Link
              href="mailto:hello@burakdev.com"
              className="text-primary underline-offset-4 underline hover:text-primary/80 font-semibold tracking-tighter"
            >
              Open to new gigs.
            </Link>
          </p>
        </div>
        <section className="md:pt-14 pt-10 relative w-full">
          <h2 className="text-3xl md:text-4xl tracking-tight">
            Timeline Of My Journey
          </h2>
          <p className="text-sm md:text-base md:max-w-md text-blog-muted max-w-2xs pt-4 tracking-tight">
            Here are pretty much all my career experiences from the last 5 years
            along with brief details.
          </p>
          <Cta className="pt-8 md:mb-0 mb-12" />
          <Timeline className="-mt-12" />
        </section>
      </div>
    </>
  );
}
