import { createMotionGetter } from "motion-provider";

export const getNotFoundMotion = createMotionGetter({
  notFound: {
    type: "MotionText",
    props: {
      elementType: "h2",
      animation: {
        mode: ["fadeIn", "filterBlurIn", "flash"],
        transition: "fadeRotate",
        duration: 1,
      },
      config: {
        duration: 0.08,
        mode: "chars",
        delayLogic: "linear",
      },
      wrapperClassName:
        "md:text-5xl text-3xl font-extrabold tracking-tighter leading pb-2 z-10",
    },
  },
  circles: {
    type: "MotionChain",
    props: {
      animation: {
        mode: ["rotateIn", "transformMaskGradient", "fadeUp"],
        transition: "cubicBounce",
        duration: 2.5,
        delay: 0,
      },
      config: {
        duration: 0.15,
        delayLogic: "linear",
      },
      elementType: "div",
      controller: {
        configView: {
          once: false,
          amount: 0.5,
        },
      },
    },
  },
});
