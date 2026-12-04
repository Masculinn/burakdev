import { createMotionGetter } from "motion-provider";

export const getHomeMotion = createMotionGetter({
  cta: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: "fadeIn",
        transition: "cubicElastic",
        delay: 0,
        duration: 1,
      },
      elementType: "div",
      className:
        "absolute top-0 left-2 size-16 object-cover blur-xl -z-20 bg-linear-to-r from-blue-500",
    },
  },
  timelineItem: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: "fadeRight",
        transition: "gentle",
        duration: 1,
        delay: 0.25,
      },
      elementType: "div",
      controller: {
        configView: {
          once: false,
          amount: 0.25,
        },
      },
    },
  },
  timelineBanner: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: "fadeRight",
        transition: "bounceSoft",
        duration: 0.66,
        delay: 0.22,
      },
      elementType: "div",
      controller: {
        configView: {
          once: false,
          amount: 0.25,
        },
      },
    },
  },
  imagePreview: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: "microWobble",
        transition: "gentle",
        duration: 1,
      },
      elementType: "div",
      className: "relative hover:z-50 shadow-2xl",
    },
  },
  imagePreviewIconWrapper: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: ["clipPop", "fadeIn"],
        transition: "smoothFast",
        duration: 2,
      },
      elementType: "div",
      className:
        "object-cover text-white size-full z-20 absolute top-0 left-0 bg-black/25 grid place-items-center-safe rounded-lg backdrop-blur-md",
    },
  },
  imagePreviewIcon: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: "scaleZoomIn",
        transition: "gentle",
        duration: 0.88,
      },
      elementType: "div",
    },
  },
  projectTitle: {
    type: "MotionText",
    props: {
      elementType: "span",
      animation: {
        mode: ["textShimmer", "transformRevealRight"],
        transition: "gentle",
        delay: 0.15,
        duration: 1.2,
      },
      config: {
        mode: "chars",
        duration: 0.11,
        delayLogic: "linear",
      },
    },
  },
});
