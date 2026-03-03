"use client";

import {
  useRef,
  useState,
  useCallback,
  useEffect,
  type CSSProperties,
} from "react";
import { cn } from "@/lib/utils";

const THUMB_WIDTH = 6;
const TRACK_MARGIN = 2;
const MIN_THUMB_HEIGHT = 24;

export interface OverlayScrollbarProps {
  children: React.ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Optional class for the inner scrollable area */
  contentClassName?: string;
}

export function OverlayScrollbar({
  children,
  className,
  style,
  contentClassName,
}: OverlayScrollbarProps) {
  const viewRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const [thumbHeight, setThumbHeight] = useState(0);
  const [thumbTop, setThumbTop] = useState(0);
  const [visible, setVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = useRef(0);
  const scrollStartTop = useRef(0);

  const updateThumb = useCallback(() => {
    const el = viewRef.current;
    if (!el) return;

    const { scrollHeight, clientHeight, scrollTop } = el;
    const scrollable = scrollHeight > clientHeight;

    if (!scrollable) {
      setVisible(false);
      return;
    }

    setVisible(true);
    const trackHeight = el.clientHeight;
    const thumbH = Math.max(
      MIN_THUMB_HEIGHT,
      (clientHeight / scrollHeight) * trackHeight,
    );
    const maxTop = trackHeight - thumbH;
    const thumbTopValue =
      maxTop <= 0 ? 0 : (scrollTop / (scrollHeight - clientHeight)) * maxTop;

    setThumbHeight(thumbH);
    setThumbTop(thumbTopValue);
  }, []);

  useEffect(() => {
    const el = viewRef.current;
    if (!el) return;

    updateThumb();

    const ro = new ResizeObserver(updateThumb);
    ro.observe(el);

    const onScroll = () => {
      if (isDragging) return;
      updateThumb();
    };
    el.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
    };
  }, [updateThumb, isDragging]);

  const handleTrackClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = viewRef.current;
      const thumb = thumbRef.current;
      if (!el || !thumb || isDragging) return;

      const track = e.currentTarget;
      const rect = track.getBoundingClientRect();
      const y = e.clientY - rect.top;
      const thumbCenter = thumbTop + thumbHeight / 2;
      const delta = y - thumbCenter;
      el.scrollTop += (delta / (rect.height - thumbHeight)) * (el.scrollHeight - el.clientHeight);
    },
    [thumbTop, thumbHeight, isDragging],
  );

  const handleThumbMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      if (!viewRef.current) return;
      setIsDragging(true);
      dragStartY.current = e.clientY;
      scrollStartTop.current = viewRef.current.scrollTop;
    },
    [],
  );

  useEffect(() => {
    if (!isDragging) return;

    const onMove = (e: MouseEvent) => {
      const el = viewRef.current;
      if (!el) return;
      const delta = e.clientY - dragStartY.current;
      const scale =
        (el.scrollHeight - el.clientHeight) /
        (el.clientHeight - thumbHeight);
      el.scrollTop = scrollStartTop.current + delta * scale;
      updateThumb();
    };
    const onUp = () => setIsDragging(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [isDragging, thumbHeight, updateThumb]);

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={style}
    >
      <div
        ref={viewRef}
        className={cn(
          "h-full w-full overflow-auto overflow-y-scroll",
          "scrollbar-overlay-native",
          contentClassName,
        )}
      >
        {children}
      </div>

      {/* Overlay track + thumb — no layout space */}
      <div
        className={cn(
          "absolute right-0 top-0 bottom-0 w-[10px] rounded-full transition-opacity",
          visible ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        style={{ marginRight: TRACK_MARGIN }}
        aria-hidden
      >
        <div
          className="absolute right-0 top-0 bottom-0 w-[6px] cursor-pointer"
          style={{ width: THUMB_WIDTH }}
          onClick={handleTrackClick}
        />
        <div
          ref={thumbRef}
          className="absolute right-0 rounded-full bg-muted-foreground/50 hover:bg-muted-foreground/70 active:bg-muted-foreground/80 cursor-grab active:cursor-grabbing transition-colors"
          style={{
            width: THUMB_WIDTH,
            height: thumbHeight,
            top: thumbTop,
            minHeight: MIN_THUMB_HEIGHT,
          }}
          onMouseDown={handleThumbMouseDown}
        />
      </div>
    </div>
  );
}
