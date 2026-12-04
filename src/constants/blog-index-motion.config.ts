import { createMotionGetter } from "motion-provider";

export const getBlogIndexMotion = createMotionGetter({
  banner: {
    type: "MotionText",
    props: {
      wrapperClassName: "text-5xl font-secondary",
      animation: {
        mode: ["textShimmer", "transformTextGlow"],
        transition: "linear",
        duration: 1,
        delay: 0.5,
      },
      elementType: "h1",
      config: {
        duration: 0.06,
        mode: "chars",
      },
    },
  },
  blogFilter: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: ["fadeIn", "typingEffect"],
        transition: "gentle",
        duration: 2,
        delay: 2,
      },
      elementType: "div",
      className:
        "absolute top-0 left-0 size-36 bg-linear-to-br from-transparent dark:via-white/30 via-black/30 to-black/0 dark:to-white/0 blur-2xl -z-20",
    },
  },
  blogCards: {
    type: "MotionChain",
    props: {
      animation: {
        mode: {
          initial: { opacity: 0.94, transform: "translateY(8px)" },
          animate: { opacity: 1, transform: "none" },
        },
        duration: 0.18,
        easing: [0.23, 1, 0.32, 1],
      },
      config: { duration: 0 },
      controller: {
        configView: { amount: "some", once: true },
      },
      className: "motion-reduce:opacity-100! motion-reduce:transform-none!",
    },
  },
  subscribeBlur: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: "fadeIn",
        transition: "smooth",
        delay: 0.5,
        duration: 1,
      },
      elementType: "div",
      className:
        "absolute top-0 left-0 size-48 bg-linear-to-br from-transparent dark:via-white/30 via-rose-500/30 to-black/0 dark:to-white/0 blur-2xl -z-10",
    },
  },
  cardHeader: {
    type: "MotionText",
    props: {
      animation: {
        mode: ["filterBlurIn", "fadeUp"],
        transition: "gentle",
        delay: 0.5,
        duration: 1,
      },
      config: {
        duration: 0.5,
        mode: "words",
        delayLogic: "cosine",
      },
      controller: {
        configView: {
          once: false,
          amount: 0.25,
        },
      },
      elementType: "h2",
      className: "text-center",
      wrapperClassName:
        "md:text-3xl text-xl tracking-tighter max-w-sm text-center text-shadow-2xs text-4xl md:text-5xl",
    },
  },
});
