import { useEffect, useRef, useState } from "react";
import { ScaleContext } from "../../context/ScaleContext";

// 전체 화면이 고정 px 캔버스(디자인 기준 1920px 폭)로 만들어져 있어서,
// 브라우저 창이 그보다 좁으면 비율 그대로 축소한다. 창이 1920px 이상이면
// scale=1이라 원래 모습 그대로이고, 각 영역 가장자리의 고정 px 패딩(70px,
// 80px, 150px 등)도 항상 그 값 그대로 유지된다 — 세로 높이는 scale 계산에
// 전혀 관여하지 않는다. (예전에 세로 스크롤을 막으려고 창 높이도 scale에
// 반영했었는데, 그러면 "폭은 충분히 넓은데 창이 낮기만 한" 흔한 노트북 화면
// 에서도 전체가 불필요하게 줄어들면서 가장자리 여백이 커 보이는 부작용이
// 있었다. 세로로 넘치는 페이지는 그냥 자연스럽게 세로 스크롤되게 둔다.)
const DESIGN_WIDTH = 1920;
// 창이 1px 좁아질 때 실제로는 그 0.8배만큼만 축소되게 하는 감쇠 비율(1:0.8).
// 1.0이면 원래대로 창 너비와 정확히 1:1로 줄어든다.
const SHRINK_RATIO = 0.8;

function getWidthScale() {
  if (typeof window === "undefined") return 1;
  const linear = Math.min(1, window.innerWidth / DESIGN_WIDTH);
  return 1 - (1 - linear) * SHRINK_RATIO;
}

export default function ViewportScaler({ children }) {
  const innerRef = useRef(null);
  const [scale, setScale] = useState(getWidthScale);
  const [naturalHeight, setNaturalHeight] = useState(0);

  useEffect(() => {
    const onResize = () => setScale(getWidthScale());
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

  const isScaled = scale < 1;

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
                  // transform: scale로만 축소되게 한다.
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
