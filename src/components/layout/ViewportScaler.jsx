import { useEffect, useRef, useState } from "react";

// 전체 화면이 이 폭(디자인 기준 캔버스, 1920px 데스크톱)을 기준으로 만들어져 있어서
// 브라우저 창이 이보다 좁을 때만 비율 그대로 축소해서 보여준다.
// 창 폭이 DESIGN_WIDTH 이상이면 scale=1이라 원래 모습 그대로(로컬 개발 화면과 동일)이고,
// 좁을 때만(배포 환경 등) 반응형처럼 줄어든다.
const DESIGN_WIDTH = 1920;

function getScale() {
  if (typeof window === "undefined") return 1;
  return Math.min(1, window.innerWidth / DESIGN_WIDTH);
}

export default function ViewportScaler({ children }) {
  const innerRef = useRef(null);
  const [scale, setScale] = useState(getScale);
  const [innerHeight, setInnerHeight] = useState(0);

  useEffect(() => {
    const onResize = () => setScale(getScale());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const el = innerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => setInnerHeight(el.scrollHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isScaled = scale < 1;

  return (
    <div
      style={
        isScaled
          ? {
              height: innerHeight ? innerHeight * scale : undefined,
              overflow: "hidden",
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
            ? { width: DESIGN_WIDTH, transform: `scale(${scale})`, transformOrigin: "top center" }
            : undefined
        }
      >
        {children}
      </div>
    </div>
  );
}
