import { useEffect, useRef, useState } from "react";
import { ScaleContext } from "../../context/ScaleContext";
import { useIsMobile } from "../../hooks/useIsMobile";

const DESIGN_WIDTH = 1920;
const GROWTH_DAMPING = 0.8;
const MAX_SCALE = 1.2;

export default function ViewportScaler({ children }) {
  const innerRef = useRef(null);
  const isMobile = useIsMobile();
  const [windowSize, setWindowSize] = useState(() =>
    typeof window === "undefined"
      ? { width: DESIGN_WIDTH, height: 0 }
      : { width: window.innerWidth, height: window.innerHeight }
  );
  const [naturalHeight, setNaturalHeight] = useState(0);

  useEffect(() => {
    const onResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const el = innerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => setNaturalHeight(el.scrollHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const widthScale = windowSize.width / DESIGN_WIDTH;
  const heightScale = naturalHeight > 0 ? windowSize.height / naturalHeight : widthScale;
  const fitScale = Math.min(widthScale, heightScale);
  const desktopScale =
    fitScale <= 1 ? fitScale : Math.min(MAX_SCALE, 1 + (fitScale - 1) * GROWTH_DAMPING);
  const scale = isMobile ? 1 : desktopScale;

  const isScaled = scale !== 1;

  return (
    <ScaleContext.Provider value={scale}>
      <div
        style={
          isScaled
            ? {
                height: naturalHeight ? naturalHeight * scale : undefined,
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-start",
              }
            : undefined
        }
      >
        <div
          ref={innerRef}
          style={
            isScaled
              ? {
                  width: DESIGN_WIDTH,
                  flexShrink: 0,
                  transform: `scale(${scale})`,
                  transformOrigin: "top center",
                }
              : undefined
          }
        >
          {children}
        </div>
      </div>
    </ScaleContext.Provider>
  );
}
