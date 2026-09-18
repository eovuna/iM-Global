import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import MegaMenu from "./MegaMenu";
import searchIcon from "../../assets/icon/search_bk.png";

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null); // 'finance' | 'stay' | null
  const [searchOpen, setSearchOpen] = useState(false);
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="relative w-full bg-white" onMouseLeave={() => setOpenMenu(null)}>
      <div className="flex items-center justify-between box-border pl-[150px] pr-[130px] py-[40px]">
        <div className="flex items-center gap-[clamp(24px,8vw,110px)]">
          <Link to="/" className="text-[50px] font-['Cal_Sans'] text-[#666] whitespace-nowrap">
            iM Global
          </Link>
          <div className="flex items-center gap-[clamp(16px,6vw,90px)] text-[32px] font-medium whitespace-nowrap">
            <span
              className="cursor-pointer text-black"
              onMouseEnter={() => setOpenMenu("finance")}
            >
              금융
            </span>
            <span
              className="cursor-pointer text-black"
              onMouseEnter={() => setOpenMenu("stay")}
            >
              체류 관리
            </span>
          </div>
        </div>
        <div className="flex items-center gap-[clamp(12px,4vw,60px)]">
          <div className="flex items-center gap-[20px]">
            {searchOpen && (
              <input
                type="text"
                autoFocus
                placeholder="검색"
                className="bg-gray1 rounded-[18px] w-[300px] px-[30px] py-[10px] text-[23px] text-black outline-none"
              />
            )}
            <button
              aria-label="search"
              onClick={() => setSearchOpen(!searchOpen)}
              className="w-[43px] h-[43px] flex items-center justify-center shrink-0"
            >
              <img src={searchIcon} alt="search" className="w-[31px] h-[31px]" />
            </button>
          </div>
          {isLoggedIn ? (
            <span
              className="text-[23px] cursor-pointer whitespace-nowrap"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              로그아웃
            </span>
          ) : (
            <Link to="/login" className="text-[23px] whitespace-nowrap">
              로그인
            </Link>
          )}
        </div>
      </div>

      <MegaMenu openMenu={openMenu} onClose={() => setOpenMenu(null)} />
    </div>
  );
}
