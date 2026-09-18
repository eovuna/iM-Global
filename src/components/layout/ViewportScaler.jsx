import { useEffect, useRef, useState } from "react";
import { ScaleContext } from "../../context/ScaleContext";

const DESIGN_WIDTH = 1920;
const DAMPING_RATIO = 0.7;

function getScale() {
  if (typeof window === "undefined") return 1;
  const linear = window.innerWidth / DESIGN_WIDTH;
  return 1 + (linear - 1) * DAMPING_RATIO;
}

export default function ViewportScaler({ children }) {
  const innerRef = useRef(null);
  const [scale, setScale] = useState(getScale);
  const [naturalHeight, setNaturalHeight] = useState(0);

  useEffect(() => {
    const onResize = () => setScale(getScale());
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
