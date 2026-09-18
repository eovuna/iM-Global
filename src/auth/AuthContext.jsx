import { createContext, useContext, useEffect, useRef, useState } from "react";

const AuthContext = createContext(null);

const AUTO_LOGOUT_MS = 3 * 60 * 1000;
const ACTIVITY_EVENTS = ["mousedown", "mousemove", "keydown", "touchstart", "scroll"];

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const timerRef = useRef(null);
  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  // 로그인 상태에서 3분 동안 아무 활동이 없으면 자동 로그아웃 (그 외에는 로그아웃 버튼을 눌러야만 로그아웃됨)
  useEffect(() => {
    if (!isLoggedIn) return;

    const resetTimer = () => {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(logout, AUTO_LOGOUT_MS);
    };

    resetTimer();
    ACTIVITY_EVENTS.forEach((event) => window.addEventListener(event, resetTimer));

    return () => {
      clearTimeout(timerRef.current);
      ACTIVITY_EVENTS.forEach((event) => window.removeEventListener(event, resetTimer));
    };
  }, [isLoggedIn]);

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
