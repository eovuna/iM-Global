import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/layout/Header";
import { TranslateSection, ExchangeRateWidget, Footer } from "./PreLogin";
import ToggleSwitch from "../../components/ToggleSwitch";
import vietnam from "../../assets/flag/vietnam.png";
import arrowRightGreen from "../../assets/icon/arrow_right_green.png";
import ddockdi3d from "../../assets/character/ddockdi_3d.png";
import { currentUser } from "../../data/mockData";
import { findVisaPeriod, addPeriod } from "../../data/VisaType";

const COUNTRY_FLAGS = { vietnam };

// 만료일까지 남은 일수를 "D-N" / "D-Day" / "D+N"(만료 지남) 형태로 변환
function formatDday(expiryDate) {
  const diffMs = expiryDate.getTime() - Date.now();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "D-Day";
  return diffDays > 0 ? `D-${diffDays}` : `D+${Math.abs(diffDays)}`;
}

function UserInfoCard() {
  const flagSrc = COUNTRY_FLAGS[currentUser.country];
  const displayName = currentUser.name.split(" ").pop();
  const period = findVisaPeriod(currentUser.visa);
  const expiryDate = period ? addPeriod(currentUser.issueDate, period) : null;

  return (
    <div className="bg-white border-[0.8px] border-[#e2e2e2] rounded-[23px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] py-[30px] px-[30px] w-[422px] flex flex-col gap-[25px] text-[24px] text-black">
      <div className="flex items-center justify-between gap-[20px]">
        <div className="flex items-center gap-[15px]">
          <div className="w-[70px] h-[70px] rounded-full bg-white border-[0.5px] border-gray1 flex items-center justify-center shrink-0">
            <img src={ddockdi3d} alt="" className="w-[56px] h-[56px] object-contain" />
          </div>
          <div className="flex items-center">
            <span className="font-semibold">{displayName}</span>
            <span className="font-semibold">님</span>
          </div>
        </div>
        <Link
          to="/stay-registration"
          className="w-[130px] h-[34px] box-border bg-[#dff7f3] text-[#00a08a] rounded-[7px] flex items-center justify-center pl-[5px] pr-0 gap-[5px] text-[14px] cursor-pointer shrink-0"
        >
          <span className="font-normal">체류 정보 보기</span>
          <img src={arrowRightGreen} alt="" className="size-[20px]" />
        </Link>
      </div>
      <div className="w-full flex items-center justify-between gap-[15px] text-[14px]">
        <div className="flex items-center p-[2px] gap-[4px]">
          <img src={flagSrc} alt="" className="w-[28.2px] h-[28.2px] rounded-full object-cover" />
          <span className="font-normal shrink-0">{currentUser.country}</span>
        </div>
        <div className="h-[33px] rounded-[7px] bg-[#f1f1f1] flex items-center justify-center px-[10px] box-border">
          <div className="flex items-center gap-[7px] shrink-0">
            <span className="font-normal">VISA Type</span>
            <span className="font-normal text-[#bdbdbd]">|</span>
            <span className="font-normal">{currentUser.visa}</span>
          </div>
        </div>
        <div className="h-[33px] rounded-[7px] bg-[#f1f1f1] flex items-center justify-center px-[10px] box-border">
          <span className="font-normal shrink-0">체류만료일 {expiryDate ? formatDday(expiryDate) : "-"}</span>
        </div>
      </div>
    </div>
  );
}

function MyAccountCard() {
  // 금액 표시 ON = 금액이 보임, OFF = 금액이 안 보임(숨김), 기본값은 ON(금액 보임)
  const [amountVisible, setAmountVisible] = useState(true);

  return (
    <div className="w-[422px] bg-white border-[0.8px] border-[#e2e2e2] rounded-[23px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] box-border pt-[30px] px-[30px] pb-[35px] flex flex-col items-center gap-[20px] text-[20px] text-black">
      <div className="flex items-start justify-center gap-[8px]">
        <div className="w-[210px] flex flex-col items-start justify-center gap-[10px]">
          <span className="w-[68px] h-[32px] font-medium flex items-center justify-center shrink-0">내 계좌</span>
          <span className="text-[15px]">000-00-000000-0</span>
        </div>
        <div className="flex items-center justify-center gap-[10px] text-[16px] text-[#838383] shrink-0">
          <span className="whitespace-nowrap">금액 숨김</span>
          <ToggleSwitch
            on={amountVisible}
            onClick={() => setAmountVisible(!amountVisible)}
            className="w-[60px] h-[34px]"
          />
        </div>
      </div>
      <span className="w-[248px] h-[66px] text-[26px] font-medium flex items-center justify-center shrink-0">
        {amountVisible ? "500,000 won" : ""}
      </span>
      <div className="self-stretch flex items-center justify-between px-[15px] gap-[20px] text-[16px] text-[#00a08a]">
        <Link
          to="/account"
          className="h-[48px] w-[140px] rounded-[7px] bg-white border border-gray3 box-border flex items-center justify-center py-[7px] px-[10px] cursor-pointer"
        >
          전체 계좌 보기
        </Link>
        <Link
          to="/transfer"
          className="h-[48px] w-[140px] rounded-[7px] bg-[#00a08a] text-white box-border flex items-center justify-center py-[7px] px-[10px] cursor-pointer"
        >
          이체하기
        </Link>
      </div>
    </div>
  );
}

function AccountSummaryCard() {
  return (
    <div className="flex flex-col gap-[20px]">
      <UserInfoCard />
      <MyAccountCard />
    </div>
  );
}

export default function PostLogin() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="max-w-[1920px] mx-auto px-[clamp(24px,6.77vw,130px)] pt-[30px] pb-[80px] flex gap-[55px] items-stretch">
        <div className="flex flex-col">
          <div className="bg-white border border-[#e2e2e2] rounded-[23px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] p-[55px] flex items-start justify-between w-[1168px]">
            <TranslateSection />
          </div>
          <div className="mt-auto pt-[41px]">
            <Footer />
          </div>
        </div>
        <div className="flex flex-col gap-[20px]">
          <AccountSummaryCard />
          <ExchangeRateWidget />
        </div>
      </div>
    </div>
  );
}
