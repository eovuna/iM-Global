import { useEffect, useRef, useState } from "react";

// 전체 화면이 고정 px 캔버스(디자인 기준 1920px 폭)로 만들어져 있어서,
// 브라우저 창이 그보다 좁거나 "낮으면"(실제 콘텐츠 높이보다 창 높이가 부족하면)
// 폭/높이 둘 다 창 안에 딱 들어오도록 비율 그대로 축소한다(letterbox 방식).
// 가로·세로 둘 다 여유가 있으면(창이 디자인 캔버스보다 넓고 높으면) scale=1이라
// 원래 모습 그대로(로컬 개발 화면과 동일)이고, 스크롤도 생기지 않는다.
const DESIGN_WIDTH = 1920;

export default function ViewportScaler({ children }) {
  const innerRef = useRef(null);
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
    // transform은 레이아웃 박스 크기 자체를 바꾸지 않으므로, scrollHeight는
    // 축소 여부와 무관하게 이 페이지의 "원본(디자인 기준) 높이"를 그대로 알려준다.
    const observer = new ResizeObserver(() => setNaturalHeight(el.scrollHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const widthScale = windowSize.width / DESIGN_WIDTH;
  const heightScale = naturalHeight > 0 ? windowSize.height / naturalHeight : 1;
  const scale = Math.min(1, widthScale, heightScale);
  const isScaled = scale < 1;

  return (
    <div
      style={
        isScaled
          ? {
              height: naturalHeight ? naturalHeight * scale : undefined,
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
