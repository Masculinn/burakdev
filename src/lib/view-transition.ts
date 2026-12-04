type Navigate = () => Promise<boolean>;

const PREFETCH_BUDGET_MS = 200;
const SNAPSHOT_UPDATE_BUDGET_MS = 300;

let navigationId = 0;
let nativeTransition:
  | { pathname: string; transition: ViewTransition }
  | undefined;

export function cancelPendingPageTransition() {
  navigationId++;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

async function prefetchWithinBudget(prefetch: () => Promise<void>) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      prefetch().then(
        () => true,
        () => false,
      ),
      new Promise<false>((resolve) => {
        timer = setTimeout(() => resolve(false), PREFETCH_BUDGET_MS);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

export async function navigateWithTransition(
  pathname: string,
  prefetch: () => Promise<void>,
  navigate: Navigate,
) {
  const request = ++navigationId;
  if (
    process.env.NODE_ENV === "development" ||
    !document.startViewTransition ||
    prefersReducedMotion()
  ) {
    await navigate();
    return;
  }

  const ready = await prefetchWithinBudget(prefetch);
  if (request !== navigationId) return;
  if (!ready || prefersReducedMotion()) {
    await navigate();
    return;
  }

  nativeTransition?.transition.skipTransition();
  let transition: ViewTransition;
  try {
    transition = document.startViewTransition(async () => {
      if (request !== navigationId) return;
      // Prefetch is advisory. Unfreeze the page if the router still has work to do.
      const timer = setTimeout(
        () => transition.skipTransition(),
        SNAPSHOT_UPDATE_BUDGET_MS,
      );
      try {
        await navigate();
      } finally {
        clearTimeout(timer);
      }
    });
  } catch {
    await navigate();
    return;
  }
  const current = { pathname, transition };
  nativeTransition = current;

  const clearTransition = () => {
    if (nativeTransition === current) nativeTransition = undefined;
  };
  void transition.ready.catch(() => undefined);
  void transition.updateCallbackDone.catch(() => undefined);
  void transition.finished.then(clearTransition, clearTransition);
}

export function fadePageIfNeeded(
  element: HTMLElement,
  pathname: string,
  signal: AbortSignal,
) {
  const fade = () => {
    if (signal.aborted || prefersReducedMotion()) return;
    const animation = element.animate?.([{ opacity: 0.6 }, { opacity: 1 }], {
      id: "page-route-fade-in",
      duration: 220,
      easing: "ease-out",
    });
    if (animation) {
      signal.addEventListener("abort", () => animation.cancel(), {
        once: true,
      });
    }
  };

  if (nativeTransition?.pathname === pathname) {
    void nativeTransition.transition.ready.catch(fade);
  } else {
    fade();
  }
}
