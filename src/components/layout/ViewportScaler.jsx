import { useEffect, useRef, useState } from "react";

// 전체 화면이 고정 px 캔버스(디자인 기준 1920x1080)로 만들어져 있어서,
// 브라우저 창이 그보다 좁거나 낮으면 폭/높이 둘 다 창 안에 딱 들어오도록
// 비율 그대로 축소한다(letterbox 방식). 창이 캔버스보다 넓고 높으면
// scale=1이라 원래 모습 그대로(로컬 개발 화면과 동일)이고, 스크롤도 안 생긴다.
//
// 중요: scale은 반드시 이 고정된 기준(DESIGN_WIDTH/DESIGN_HEIGHT)으로만 계산해야 한다.
// 페이지마다 실제 콘텐츠 높이가 다른데(홈/로그인/체류챗봇 등), 그 값으로 scale을
// 계산하면 같은 창 크기에서도 페이지마다 scale이 달라져서 공통 컴포넌트인
// 헤더가 페이지를 옮길 때마다 커졌다 작아졌다 하는 버그가 생긴다. 실측 높이
// (naturalHeight)는 오직 바깥 래퍼의 높이를 그 페이지 콘텐츠에 맞게 보정하는
// 용도로만 쓰고, scale 자체에는 관여하지 않는다 — 특정 페이지가 기준 높이보다
// 더 길면(예: 콘텐츠가 아주 긴 홈 화면) 그 페이지만 자연스럽게 세로 스크롤되고,
// 나머지 페이지는 스크롤 없이 정확히 들어맞는다.
const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;

export default function ViewportScaler({ children }) {
  const innerRef = useRef(null);
  const [windowSize, setWindowSize] = useState(() =>
    typeof window === "undefined"
      ? { width: DESIGN_WIDTH, height: DESIGN_HEIGHT }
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
    // 축소 여부와 무관하게 이 페이지의 원본(디자인 기준) 높이를 그대로 알려준다.
    const observer = new ResizeObserver(() => setNaturalHeight(el.scrollHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const widthScale = windowSize.width / DESIGN_WIDTH;
  const heightScale = windowSize.height / DESIGN_HEIGHT;
  const scale = Math.min(1, widthScale, heightScale);
  const isScaled = scale < 1;

  return (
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
                // flex 컨테이너의 자식이라 기본 flex-shrink:1 때문에 브라우저가
                // 이 1920px 박스 자체를 페이지 콘텐츠에 맞춰 제멋대로 찌그러뜨릴 수
                // 있다(페이지마다 내부 콘텐츠 폭이 달라서 페이지마다 다르게 찌그러짐
                // → 헤더가 페이지마다 다른 크기로 보이는 버그의 원인이었다).
                // flexShrink:0으로 막아서 오직 transform: scale로만 축소되게 한다.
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
  );
}
