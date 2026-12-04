import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import { useIsMobile } from "../../hooks/useIsMobile";
import searchIcon from "../../assets/icon/search_bk.png";

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="relative w-full bg-white" onMouseLeave={() => setOpenMenu(null)}>
      <div className="flex items-center justify-between box-border px-[20px] py-[13px] lg:py-[40px] lg:pl-[150px] lg:pr-[130px]">
        <div className="flex items-center gap-[16px] lg:gap-[110px]">
          <Link to="/" className="text-[22px] lg:text-[50px] font-['Cal_Sans'] text-[#666] whitespace-nowrap">
            iM Global
          </Link>
          <div className="hidden lg:flex items-center gap-[20px] lg:gap-[90px] text-[18px] lg:text-[32px] font-medium whitespace-nowrap">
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
        <div className="flex items-center gap-[10px] lg:gap-[60px]">
          <div className="flex items-center gap-[16px] lg:gap-[20px]">
            {searchOpen && (
              <input
                type="text"
                autoFocus
                placeholder="검색"
                className="absolute top-full left-[20px] lg:left-[16px] right-[20px] lg:right-[16px] z-10 lg:static bg-gray1 rounded-[14px] lg:rounded-[18px] lg:w-[300px] py-[8px] lg:py-[10px] px-[20px] lg:px-[30px] text-[13px] lg:text-[23px] text-black outline-none"
              />
            )}
            <button
              aria-label="search"
              onClick={() => setSearchOpen(!searchOpen)}
              className="w-[34px] lg:w-[43px] h-[34px] lg:h-[43px] flex items-center justify-center shrink-0"
            >
              <img src={searchIcon} alt="search" className="w-[20px] lg:w-[31px] h-[20px] lg:h-[31px]" />
            </button>
          </div>
          {isLoggedIn ? (
            <span
              className="text-[13px] lg:text-[23px] cursor-pointer whitespace-nowrap"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              로그아웃
            </span>
          ) : (
            <Link to="/login" className="text-[13px] lg:text-[23px] whitespace-nowrap">
              로그인
            </Link>
          )}
          <button
            type="button"
            aria-label="메뉴 열기"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(true)}
            className="flex lg:hidden flex-col items-center justify-center gap-[4px] size-[35px] shrink-0"
          >
            <span className="w-[18px] lg:w-[22px] h-[2px] bg-black" />
            <span className="w-[18px] lg:w-[22px] h-[2px] bg-black" />
            <span className="w-[18px] lg:w-[22px] h-[2px] bg-black" />
          </button>
        </div>
      </div>

      <MegaMenu openMenu={openMenu} onClose={() => setOpenMenu(null)} />
      {isMobile && mobileMenuOpen && <MobileMenu onClose={() => setMobileMenuOpen(false)} />}
    </div>
  );
}
