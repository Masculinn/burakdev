import { createMotionGetter } from "motion-provider";

const shareImageAnimation = {
  transition: "cubicElastic",
  delay: 0,
} as const;

const shareImageConfig = {
  img: "/assets/newsletter.svg",
};

export const getBlogPostMotion = createMotionGetter({
  coverOverlay: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: "fadeIn",
        transition: "gentle",
        delay: 0.6,
        duration: 0.8,
      },
      elementType: "div",
      className:
        "bg-linear-to-b from-transparent dark:to-80% to-background size-full object-contain absolute inset-0",
    },
  },
  draggableCurved: {
    type: "MotionText",
    props: {
      animation: {
        mode: ["fadeUp", "filterBlurIn"],
        transition: "gentle",
        delay: 0.25,
        duration: 1,
      },
      config: {
        duration: 0.06,
        mode: "chars",
      },
      elementType: "span",
    },
  },
  copyCode: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: ["fadeIn", "filterBlurIn"],
        transition: "gentle",
      },
      elementType: "div",
    },
  },
  mdBlockquote: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: ["fadeIn", "typingEffect"],
        transition: "gentle",
        duration: 2,
        delay: 0.5,
      },
      controller: {
        configView: {
          once: false,
          amount: 0.5,
        },
      },
      elementType: "div",
    },
  },
  recommendation: {
    type: "MotionText",
    props: {
      animation: {
        mode: ["fadeUp", "filterBlurIn"],
        transition: "cubicBounce",
        duration: 1,
      },
      config: {
        duration: 0.08,
        mode: "words",
        delayLogic: "linear",
      },
      elementType: "h2",
    },
  },
  promoCard: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: ["fadeUp", "filterBlurIn"],
        transition: "cubicBounce",
        duration: 1,
      },
      elementType: "div",
      className: "scale-110",
    },
  },
  codeSnippet: {
    type: "MotionChain",
    props: {
      animation: {
        mode: ["fadeIn", "filterBlurIn"],
        transition: "gentle",
        duration: 0.66,
      },
      controller: {
        configView: {
          once: true,
          amount: 0.25,
        },
      },
      elementType: "div",
      config: {
        duration: 0.08,
        delayLogic: "linear",
      },
    },
  },
  tableOfContents: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: ["filterBlurIn", "fadeRight"],
        transition: "overshoot",
        duration: 0.88,
      },
      elementType: "aside",
    },
  },
  shareImageDesktop: {
    type: "MotionImage",
    props: {
      animation: {
        ...shareImageAnimation,
        mode: ["rotateRoll", "scaleZoomIn", "rotateFlipY", "opacity"],
        duration: 1,
      },
      config: {
        ...shareImageConfig,
        duration: 1.2,
        delayLogic: "pendulum",
        fn: "hover",
        pieces: 81,
      },
    },
  },
  shareImageMobile: {
    type: "MotionImage",
    props: {
      animation: {
        ...shareImageAnimation,
        mode: ["rotateRoll", "scaleZoomIn", "rotateFlipY", "flash"],
        duration: 2,
      },
      config: {
        ...shareImageConfig,
        duration: 1.5,
        delayLogic: "jitter",
        pieces: 49,
      },
    },
  },
});
