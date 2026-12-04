import { createMotionGetter } from "motion-provider";

export const getAppLayoutMotion = createMotionGetter({
  navUserName: {
    type: "MotionText",
    props: {
      animation: {
        mode: ["fadeUp", "filterBlurIn", "flash"],
        transition: "gentle",
        delay: 0.25,
        duration: 0.8,
      },
      config: {
        duration: 0.05,
        delayLogic: "linear",
        mode: "chars",
      },
      controller: {
        configView: {
          amount: 0.5,
          once: false,
        },
      },
      wrapperClassName: "truncate font-medium text-md flex-1",
      elementType: "p",
    },
  },
  navUserEmail: {
    type: "MotionText",
    props: {
      elementType: "p",
      animation: {
        mode: ["fadeDown", "filterBlurIn", "flash"],
        transition: "gentle",
        delay: 0.75,
        duration: 0.8,
      },
      config: {
        duration: 0.05,
        delayLogic: "linear",
        mode: "chars",
      },
      wrapperClassName: "truncate text-xs",
    },
  },
  navBlogs: {
    type: "MotionContainer",
    props: {
      animation: {
        mode: ["fadeLeft", "filterBlurIn"],
        transition: "gentle",
        duration: 0.8,
      },
      elementType: "div",
    },
  },
});
