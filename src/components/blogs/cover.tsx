import { getBlogPostMotion } from "@/constants/blog-post-motion.config";
import { useIsMobile } from "@/hooks/use-mobile";
import type { BlogType } from "@/interfaces";
import getIcon from "@/lib/getIcon";
import { cn } from "@/lib/utils";
import { Timer } from "lucide-react";
import { MotionContainer, MotionText, useReducedMotion } from "motion-provider";
import {
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { LqipImage } from "../lqip-image";
import { Badge } from "../ui/badge";
import { PostDifficulty } from "./post-difficulty";

type CoverProps = Omit<BlogType, "content" | "description"> & {
  readingTime: number | null;
  className?: string;
};

export default function Cover({
  banner_image,
  tags,
  id,
  level,
  published_at,
  title,
  readingTime,
  className,
}: CoverProps) {
  const isMobile = useIsMobile();
  const date = new Date(published_at).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <header
      className={cn(
        "md:h-auto md:min-h-80 h-auto w-full",
        "overflow-hidden relative md:p-12 p-6 mb-8",
        "flex items-center-safe justify-center rounded-t-2xl",
        className,
      )}
      tabIndex={-1}
    >
      <h1
        className="font-bold tracking-tighter max-w-2xl text-shadow-2xs z-50 text-4xl md:text-5xl my-16 text-foreground"
        style={{ viewTransitionName: `post-title-${id}` }}
      >
        {title}
      </h1>
      <time className="font-secondary text-xs absolute md:bottom-6 md:right-6 bottom-4 right-4 z-50">
        {date}
      </time>
      <LqipImage
        alt={title}
        src={banner_image}
        loading="lazy"
        className="absolute inset-0 object-cover md:object-center size-full -z-10 rounded-2xl"
        style={{ viewTransitionName: `post-cover-${id}` }}
      />
      <PostDifficulty
        level={level}
        clasName="z-50 text-xs top-4 left-4 absolute"
        style={{ viewTransitionName: `post-badge-${id}` }}
      />
      <MotionContainer {...getBlogPostMotion("coverOverlay")} />
      {!isMobile && tags.length > 0 && <DraggableCurved items={tags} />}
      {readingTime && (
        <Badge
          variant="outline"
          className="absolute bottom-4 left-4 z-50 font-secondary font-extralight"
        >
          <Timer />
          {Math.ceil(readingTime)} min
        </Badge>
      )}
    </header>
  );
}

type DragSample = {
  pointerId: number;
  x: number;
  time: number;
  velocity: number;
};

const AUTO_SPIN_SPEED = 0.012; // Degrees per millisecond.
const DRAG_SENSITIVITY = 0.6; // Degrees per pixel.
const INERTIA_DECAY_TIME = 160; // Milliseconds.

function DraggableCurved({ items }: { items: string[] }) {
  const reducedMotion = useReducedMotion();
  const wheel = useRef<HTMLDivElement>(null);
  const drag = useRef<DragSample | null>(null);
  const rotation = useRef({ angle: 0, velocity: 0, activeIndex: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const angleIncrement = 360 / items.length;

  const rotateBy = useCallback(
    (delta: number) => {
      if (!wheel.current) return;
      const state = rotation.current;
      state.angle = (((state.angle + delta) % 360) + 360) % 360;
      wheel.current.style.transform = `rotate(${state.angle}deg)`;

      const index =
        (items.length - Math.round(state.angle / angleIncrement)) %
        items.length;
      if (index !== state.activeIndex) {
        state.activeIndex = index;
        setActiveIndex(index);
      }
    },
    [angleIncrement, items.length],
  );

  useEffect(() => {
    if (reducedMotion) return;

    let previousFrame: number | undefined;
    let animationFrame = requestAnimationFrame(spin);

    function spin(time: number) {
      const elapsed = Math.min(time - (previousFrame ?? time), 32);
      previousFrame = time;
      if (!drag.current) {
        const state = rotation.current;
        rotateBy((AUTO_SPIN_SPEED + state.velocity) * elapsed);
        state.velocity *= Math.exp(-elapsed / INERTIA_DECAY_TIME);
      }
      animationFrame = requestAnimationFrame(spin);
    }

    return () => {
      cancelAnimationFrame(animationFrame);
      rotation.current.velocity = 0;
    };
  }, [reducedMotion, rotateBy]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || drag.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    rotation.current.velocity = 0;
    drag.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      time: event.timeStamp,
      velocity: 0,
    };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const sample = drag.current;
    if (!sample || event.pointerId !== sample.pointerId) return;

    const delta = (event.clientX - sample.x) * DRAG_SENSITIVITY;
    const elapsed = Math.max(event.timeStamp - sample.time, 1);
    rotateBy(delta);
    sample.x = event.clientX;
    sample.time = event.timeStamp;
    sample.velocity = delta / elapsed;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const sample = drag.current;
    if (!sample || event.pointerId !== sample.pointerId) return;

    if (
      !reducedMotion &&
      event.type === "pointerup" &&
      event.timeStamp - sample.time < 100
    ) {
      rotation.current.velocity = sample.velocity;
    }
    drag.current = null;
  }

  return (
    <div className="-right-1/4 w-auto relative md:block hidden">
      <div
        ref={wheel}
        className="relative flex size-60 touch-pan-y select-none cursor-grab items-center justify-center active:cursor-grabbing"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        {items.map((item, index) => {
          const rotate = angleIncrement * index;
          const Icon = getIcon(item.toLowerCase());

          return (
            <div
              key={item}
              className={cn(
                "absolute tracking-tighter  transition-all text-background flex items-center justify-center flex-col pointer-events-none",
                index === activeIndex && "text-foreground",
              )}
              style={{
                transform: `rotate(${rotate}deg) translateX(-120px)`,
                transformOrigin: "center center",
              }}
            >
              <Icon
                className="size-6 shrink-0"
                fill="currentColor"
                stroke="none"
              />
              {index === activeIndex ? (
                <MotionText {...getBlogPostMotion("draggableCurved")}>
                  {item}
                </MotionText>
              ) : (
                <span className="invisible">{item}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
