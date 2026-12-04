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
    <div className="bg-white border-[0.8px] border-[#e2e2e2] rounded-[18px] lg:rounded-[23px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] py-[20px] lg:py-[30px] px-[14px] lg:px-[30px] w-full min-w-0 box-border lg:w-[422px] flex flex-col gap-[13px] lg:gap-[25px] text-[14px] lg:text-[24px] text-black">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-[13px] lg:gap-[20px]">
        <div className="flex items-center gap-[12px] lg:gap-[15px]">
          <div className="size-[45px] lg:size-[70px] rounded-full bg-white border-[0.5px] border-gray1 flex items-center justify-center shrink-0">
            <img src={ddockdi3d} alt="" className="size-[35px] lg:size-[56px] object-contain" />
          </div>
          <div className="flex items-center">
            <span className="font-semibold">{displayName}</span>
            <span className="font-semibold">님</span>
          </div>
        </div>
        <Link
          to="/stay-registration"
          className="w-full lg:w-[130px] h-[27px] lg:h-[34px] box-border bg-[#dff7f3] text-[#00a08a] rounded-[6px] lg:rounded-[7px] flex items-center justify-center pl-[4px] lg:pl-[5px] pr-0 gap-[4px] lg:gap-[5px] text-[11px] lg:text-[14px] cursor-pointer shrink-0"
        >
          <span className="font-normal">체류 정보 보기</span>
          <img src={arrowRightGreen} alt="" className="size-[11px] lg:size-[20px]" />
        </Link>
      </div>
      <div className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-[8px] lg:gap-[15px] text-[11px] lg:text-[14px]">
        <div className="flex items-center p-[2px] gap-[3px] lg:gap-[4px]">
          <img src={flagSrc} alt="" className="w-[11px] lg:w-[28.2px] h-[11px] lg:h-[28.2px] rounded-full object-cover" />
          <span className="font-normal shrink-0">{currentUser.country}</span>
        </div>
        <div className="h-[26px] lg:h-[33px] rounded-[6px] lg:rounded-[7px] bg-[#f1f1f1] flex items-center justify-center px-[8px] lg:px-[10px] box-border">
          <div className="flex items-center gap-[6px] lg:gap-[7px] shrink-0">
            <span className="font-normal">VISA Type</span>
            <span className="font-normal text-[#bdbdbd]">|</span>
            <span className="font-normal">{currentUser.visa}</span>
          </div>
        </div>
        <div className="h-[26px] lg:h-[33px] rounded-[6px] lg:rounded-[7px] bg-[#f1f1f1] flex items-center justify-center px-[8px] lg:px-[10px] box-border">
          <span className="font-normal shrink-0">체류만료일 {expiryDate ? formatDday(expiryDate) : "-"}</span>
        </div>
      </div>
    </div>
  );
}

function MyAccountCard() {
  const [amountVisible, setAmountVisible] = useState(true);

  return (
    <div className="w-full lg:w-[422px] bg-white border-[0.8px] border-[#e2e2e2] rounded-[18px] lg:rounded-[23px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] box-border min-w-0 pt-[20px] lg:pt-[30px] pb-[20px] lg:pb-[35px] px-[14px] lg:px-[30px] flex flex-col items-center justify-between lg:justify-start gap-[10px] lg:gap-[20px] text-[13px] lg:text-[20px] text-black">
      <div className="flex flex-col lg:flex-row lg:items-start self-stretch lg:self-auto lg:justify-center gap-[6px] lg:gap-[8px]">
        <div className="lg:w-[210px] flex flex-col items-start justify-center gap-[8px] lg:gap-[10px]">
          <span className="lg:w-[68px] lg:h-[32px] font-medium flex items-center justify-center shrink-0">내 계좌</span>
          <span className="text-[12px] lg:text-[15px]">000-00-000000-0</span>
        </div>
        <div className="flex items-center justify-between lg:justify-center gap-[8px] lg:gap-[10px] text-[12px] lg:text-[16px] text-[#838383] shrink-0">
          <span className="whitespace-nowrap">금액 숨김</span>
          <ToggleSwitch
            on={amountVisible}
            onClick={() => setAmountVisible(!amountVisible)}
            className="w-[32px] lg:w-[60px] h-[18px] lg:h-[34px]"
          />
        </div>
      </div>
      <span className="w-full lg:w-[248px] h-[32px] lg:h-[66px] text-[16px] lg:text-[26px] font-medium flex items-center justify-center shrink-0">
        {amountVisible ? "500,000 won" : ""}
      </span>
      <div className="self-stretch flex flex-col lg:flex-row lg:items-center justify-between lg:px-[15px] gap-[8px] lg:gap-[20px] text-[12px] lg:text-[16px] text-[#00a08a]">
        <Link
          to="/account"
          className="h-[34px] lg:h-[48px] w-full lg:w-[140px] rounded-[6px] lg:rounded-[7px] bg-white border border-gray3 box-border flex items-center justify-center py-[6px] lg:py-[7px] px-[8px] lg:px-[10px] cursor-pointer"
        >
          전체 계좌 보기
        </Link>
        <Link
          to="/transfer"
          className="h-[34px] lg:h-[48px] w-full lg:w-[140px] rounded-[6px] lg:rounded-[7px] bg-[#00a08a] text-white box-border flex items-center justify-center py-[6px] lg:py-[7px] px-[8px] lg:px-[10px] cursor-pointer"
        >
          이체하기
        </Link>
      </div>
    </div>
  );
}

function AccountSummaryCard() {
  return (
    <div className="order-1 lg:order-none grid grid-cols-2 gap-[10px] lg:flex lg:flex-col lg:gap-[20px]">
      <UserInfoCard />
      <MyAccountCard />
    </div>
  );
}

export default function PostLogin() {
  return (
    <div className="min-h-screen lg:min-h-[1080px] bg-white">
      <Header />
      <div className="flex flex-col gap-[16px] px-[20px] pt-[16px] pb-[32px] lg:max-w-[1920px] lg:mx-auto lg:pt-[30px] lg:pb-[80px] lg:px-[130px] lg:flex-row lg:gap-[55px] lg:items-stretch">
        <div className="contents lg:flex lg:flex-col">
          <div className="order-2 lg:order-none bg-white border border-[#e2e2e2] rounded-[18px] lg:rounded-[23px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] px-[24px] py-[16px] flex flex-col gap-[24px] lg:p-[55px] lg:flex-row lg:gap-0 lg:items-start justify-between w-full lg:w-[1168px]">
            <TranslateSection />
          </div>
          <div className="order-4 lg:order-none mt-auto pt-[19px] lg:pt-[41px]">
            <Footer />
          </div>
        </div>
        <div className="contents lg:flex lg:flex-col lg:gap-[20px]">
          <AccountSummaryCard />
          <div className="order-3 lg:contents">
            <ExchangeRateWidget />
          </div>
        </div>
      </div>
    </div>
  );
}
