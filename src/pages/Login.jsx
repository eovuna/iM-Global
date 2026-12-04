import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import { useAuth } from "../hooks/useAuth";
import { demoLoginId, demoLoginPassword } from "../data/mockData";
import { useIsMobile } from "../hooks/useIsMobile";
import dancingDandi from "../assets/character/dancing_dandi.mp4";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const isMobile = useIsMobile();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (id === demoLoginId && password === demoLoginPassword) {
      setError("");
      login();
      navigate("/");
    } else {
      setError("아이디 또는 비밀번호가 올바르지 않습니다.");
    }
  };

  return (
    <div className="min-h-screen lg:min-h-[1080px] bg-white">
      <Header />
      <div className="flex items-center justify-center px-[20px] py-[32px] lg:h-[730px] lg:gap-[231px] lg:p-0">
        {!isMobile && (
          <div className="w-full lg:w-[319px] h-auto lg:h-[319px] overflow-hidden shrink-0">
            <video
              src={dancingDandi}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover scale-110"
            />
          </div>
        )}
        <div className="flex flex-col gap-[26px] w-full lg:gap-[90px] lg:w-[810px]">
          <h2 className="text-[21px] lg:text-[44px] text-black">로그인</h2>
          <div className="flex flex-col gap-[16px] lg:gap-[70px]">
            <div className="flex flex-col gap-[16px] lg:flex-row lg:items-stretch lg:gap-[50px]">
              <div className="flex flex-col gap-[13px] lg:gap-[30px] w-full lg:w-[617px]">
                <input
                  placeholder="아이디"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  className="border border-[#d9d9d9] rounded-[8px] lg:rounded-[10px] h-[45px] lg:h-[72px] px-[24px] lg:px-[40px] text-[13px] lg:text-[22px] outline-none"
                />
                <input
                  placeholder="비밀번호"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  className="border border-[#d9d9d9] rounded-[8px] lg:rounded-[10px] h-[45px] lg:h-[72px] px-[24px] lg:px-[40px] text-[13px] lg:text-[22px] outline-none"
                />
              </div>
              <button
                onClick={handleLogin}
                className="bg-[#00a08a] text-white rounded-[8px] lg:rounded-[10px] h-[45px] w-full lg:h-auto lg:w-[143px] text-[14px] lg:text-[24px]"
              >
                로그인
              </button>
            </div>
            {error && <p className="text-[12px] lg:text-[16px] text-[#b91f1f]">{error}</p>}
            <div className="flex gap-[16px] lg:gap-[40px] text-[13px] lg:text-[20px] font-normal text-black">
              <span className="cursor-pointer">아이디 찾기 &gt;</span>
              <span className="cursor-pointer">비밀번호 재설정 &gt;</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
