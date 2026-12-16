import { Github } from "@/components/icons/svg-icons";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

type Props = {
  src?: string;
  title?: string;
  width?: string | number;
  height?: string | number;
};

function website(value: unknown) {
  if (
    typeof value !== "string" ||
    !/^https?:\/\/[^/]/i.test(value) ||
    /[\s\\]/.test(value)
  )
    return null;
  try {
    const url = new URL(value);
    return url.username || url.password ? null : url;
  } catch {
    return null;
  }
}

const demoOrigin = website(process.env.NEXT_PUBLIC_DEMO_ORIGIN?.trim())?.origin;

function dimension(value: unknown, min: number, max: number, fallback: number) {
  const size = Number(value);
  return Number.isFinite(size)
    ? Math.min(max, Math.max(min, Math.round(size)))
    : fallback;
}

export function MdIframe({ src, title, width, height }: Props) {
  const url = website(src);
  if (!url) return null;

  const label = typeof title === "string" ? title.trim() : "";
  const description = label || `Interactive demo from ${url.host}`;
  const frameWidth = dimension(width, 25, 100, 100);
  const frameHeight = dimension(height, 160, 1600, 420);

  return (
    <figure
      className="my-6 min-w-0 max-w-full overflow-hidden rounded-xl border border-border bg-background"
      style={{ width: `${frameWidth}%` }}
    >
      <figcaption className="flex items-center bg-muted/40 px-3 py-2 text-sm">
        <a
          className="inline-flex min-w-0 justify-between w-full items-center gap-2 text-muted-foreground hover:text-foreground"
          href={`https://github.com/Masculinn/justcodesessions/tree/main/src/app${url.pathname}/page.tsx`}
          aria-label={`Open ${description} in a new tab`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="truncate">{label || "Open via GitHub"}</span>
          <Github className="size-4 shrink-0" aria-hidden="true" />
        </a>
      </figcaption>
      {url.origin === demoOrigin && (
        <DemoFrame
          key={url.href}
          src={url.href}
          title={description}
          height={frameHeight}
        />
      )}
    </figure>
  );
}

type Phase = "waiting" | "manual" | "loading" | "ready" | "timeout";

function DemoFrame({
  src,
  title,
  height,
}: {
  src: string;
  title: string;
  height: number;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("waiting");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const target = slot.current;
    if (!target) return;

    if (!("IntersectionObserver" in window)) {
      setPhase("manual");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.intersectionRatio > 0)) {
          observer.disconnect();
          setPhase("loading");
        }
      },
      { threshold: Number.EPSILON },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const watchDemo = (frame: HTMLIFrameElement | null) => {
    if (!frame) return;
    const timeout = window.setTimeout(() => setPhase("timeout"), 20_000);
    function cleanup() {
      window.clearTimeout(timeout);
      window.removeEventListener("message", onMessage);
    }
    function onMessage(event: MessageEvent) {
      if (
        event.origin === demoOrigin &&
        event.source === frame?.contentWindow &&
        event.data === "justcodebase:ready"
      ) {
        cleanup();
        setPhase("ready");
      }
    }
    window.addEventListener("message", onMessage);
    return cleanup;
  };

  const ready = phase === "ready";
  const loading = phase === "loading";
  function pulse(step: number, className: string) {
    return {
      className: cn(
        "rounded-full",
        className,
        loading &&
          "relative motion-safe:before:absolute motion-safe:before:inset-0 motion-safe:before:rounded-full motion-safe:before:bg-primary motion-safe:before:opacity-0 motion-safe:before:animate-demo-pulse motion-safe:before:[animation-delay:inherit]",
      ),
      style: loading ? { animationDelay: `${step * 90}ms` } : undefined,
    };
  }

  return (
    <div
      ref={slot}
      className="relative grid w-full place-items-center overflow-hidden border-t border-border"
      style={{ height }}
      aria-busy={loading}
    >
      {(loading || ready || phase === "timeout") && (
        <iframe
          key={attempt}
          ref={watchDemo}
          title={title}
          referrerPolicy="no-referrer"
          sandbox={
            demoOrigin === window.location.origin
              ? "allow-scripts"
              : "allow-scripts allow-same-origin"
          }
          allow="camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'"
          src={src}
          inert={!ready}
          className={`absolute inset-0 block size-full border-0 motion-safe:transition-opacity motion-safe:duration-200 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {(phase === "waiting" || loading) && (
        <div className="absolute inset-0 grid place-items-center">
          {loading && <span className="sr-only">Loading {title}</span>}
          <div
            aria-hidden="true"
            className="grid w-3/5 max-w-64 gap-4 overflow-hidden rounded-2xl border border-border bg-background p-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div {...pulse(0, "h-3 w-1/2 bg-foreground/10")} />
              <div {...pulse(1, "h-5 w-1/4 bg-foreground/10")} />
            </div>
            <div {...pulse(2, "h-3 bg-foreground/5")}>
              <div {...pulse(3, "size-3 bg-foreground/15")} />
            </div>
            <div {...pulse(4, "h-3 bg-foreground/5")}>
              <div {...pulse(5, "ml-[60%] size-3 bg-primary/60")} />
            </div>
            <div className="flex items-center justify-between">
              <div {...pulse(6, "h-5 w-1/4 bg-foreground/10")} />
              <div {...pulse(7, "h-3 w-1/2 bg-foreground/10")} />
            </div>
            <div {...pulse(8, "h-3 bg-foreground/5")}>
              <div {...pulse(9, "ml-[60%] size-3 bg-primary/60")} />
            </div>
            <div {...pulse(10, "h-3 bg-foreground/5")}>
              <div {...pulse(11, "size-3 bg-foreground/15")} />
            </div>
          </div>
        </div>
      )}
      {(phase === "manual" || phase === "timeout") && (
        <div className="grid justify-items-center gap-3 p-3 text-center text-sm">
          {phase === "timeout" && (
            <p role="status">This demo is taking longer than expected.</p>
          )}
          <button
            type="button"
            className="rounded-full bg-foreground px-4 py-2 text-background motion-safe:transition-transform active:scale-95"
            onClick={() => {
              setAttempt((value) => value + 1);
              setPhase("loading");
            }}
          >
            {phase === "timeout" ? "Try again" : "Load demo"}
          </button>
        </div>
      )}
    </div>
  );
}
