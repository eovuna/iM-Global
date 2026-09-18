import { createContext } from "react";

// 현재 화면 축소 비율(ViewportScaler)을 공유한다 — 화면 스케일 밖(예: PasswordModal의
// portal)에 있는 요소도 이 값을 읽어서 자기 크기를 맞출 수 있게.
export const ScaleContext = createContext(1);
