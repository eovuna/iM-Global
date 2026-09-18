import { useEffect, useRef, useState } from "react";
import { ScaleContext } from "../../context/ScaleContext";

// 전체 화면이 고정 px 캔버스(디자인 기준 1920px 폭)로 만들어져 있다.
// 창이 1920px보다 좁아지거나 넓어지는 만큼을 그대로(1:1) 반영하지 않고,
// 그 차이의 DAMPING_RATIO만큼만 반영해서 완만하게 커지거나 작아지게 한다.
// (창이 1920px보다 좁아져도, 넓어져도 둘 다 이 비율로 감쇠된다.)
// 세로 높이는 scale 계산에 전혀 관여하지 않는다 — 세로로 넘치는 페이지는
// 그냥 자연스럽게 세로 스크롤되게 둔다.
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

  // scale이 정확히 1일 때만(창 너비가 정확히 1920px일 때만) 굳이 스타일을
  // 안 걸어도 되지만, 그런 경우는 사실상 없다시피 해서 항상 걸어도 무방하다 —
  // 창 너비가 조금이라도 다르면 감쇠된 scale이 1이 아니게 된다.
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
                  // flex 자식은 기본 flex-shrink:1이라 이 박스가 콘텐츠에 맞춰
                  // 제멋대로 찌그러질 수 있다 — flexShrink:0으로 막아서 오직
                  // transform: scale로만 축소·확대되게 한다.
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
