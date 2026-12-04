import { useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import { bankAccountFormats } from "../../data/ko_bank";
import { initialRecentSent } from "../../data/mockData";
import { useIsMobile } from "../../hooks/useIsMobile";
import BankAccountNumberInput from "../../components/BankAccountNumberInput";
import { stripToDigits } from "../../utils/accountNumber";
import star from "../../assets/icon/star.png";
import starY from "../../assets/icon/star_y.png";
import dropdownDown from "../../assets/icon/dropdown_down.png";
import dropdownUp from "../../assets/icon/dropdown_up.png";

const bankNames = Object.keys(bankAccountFormats);

function lookupDepositorName(accountNo) {
  return accountNo ? "홍길동" : "";
}

export default function XferBank() {
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const fromAccount = location.state?.fromAccount || {
    name: "iM뱅크 입출금통장",
    no: "000-00-000000-0",
    balance: "₩ 00,000,000",
  };

  const [recipient, setRecipient] = useState(
    location.state?.recipient || { bank: "", accountNo: "", name: "" }
  );
  const [recentSent, setRecentSent] = useState(initialRecentSent);
  const [bankOpen, setBankOpen] = useState(false);
  const [bankDropdownHeight, setBankDropdownHeight] = useState(0);
  const cardRef = useRef(null);
  const bankButtonRef = useRef(null);

  useLayoutEffect(() => {
    if (!bankOpen || !cardRef.current || !bankButtonRef.current) return;
    const cardBottom = cardRef.current.getBoundingClientRect().bottom;
    const buttonBottom = bankButtonRef.current.getBoundingClientRect().bottom;
    setBankDropdownHeight(cardBottom - buttonBottom - 10 + 50);
  }, [bankOpen]);

  const toggleFavorite = (idx) => {
    setRecentSent((list) => list.map((it, i) => (i === idx ? { ...it, favorite: !it.favorite } : it)));
  };
  const sortedRecent = [...recentSent].sort((a, b) => (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0));
  const recentSentScrollable = sortedRecent.length > 3;

  const handleAccountNo = (v) => setRecipient({ ...recipient, accountNo: v, name: lookupDepositorName(v) });
  const pickRecent = (item) =>
    setRecipient({ bank: item.bank, accountNo: stripToDigits(item.no), name: item.name });

  const canProceed = recipient.bank && recipient.accountNo;

  return (
    <PageLayout title="이체">
      <div className="flex flex-col lg:flex-row h-auto lg:h-[689px] lg:items-center gap-[16px] lg:gap-[70px] w-full lg:w-[1620px] lg:pl-[40px]">
        <div ref={cardRef} className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] h-auto lg:h-[689px] w-full lg:w-[880px] shrink-0 box-border py-[19px] lg:py-[80px] px-[24px] lg:px-[70px] flex flex-col gap-[16px] lg:gap-[90px]">
          <div className="flex flex-col gap-[16px] lg:gap-[20px] w-full">
            <p className="text-[16px] lg:text-[26px] text-black">출금계좌</p>
            <div className="border border-gray3 rounded-[6px] lg:rounded-[8px] h-[48px] lg:h-[75px] py-[13px] px-[24px] lg:py-[25px] lg:px-[40px] gap-[16px] lg:gap-[20px] flex items-center justify-between text-[13px] lg:text-[22px] text-black">
              <span>{fromAccount.name}</span>
              <span className="font-normal">{fromAccount.balance}</span>
            </div>
          </div>
          <div className="flex flex-col gap-[16px] lg:gap-[20px] w-full">
            <p className="text-[16px] lg:text-[26px] text-black flex flex-wrap items-center gap-[8px] lg:gap-[25px]">
              받는 분 {recipient.name && <span>{recipient.name} ({recipient.bank})</span>}
            </p>
            <div className="flex flex-col gap-[12px] lg:gap-[15px] pl- w-full">
              <div className="flex flex-col lg:flex-row lg:items-center w-full gap-[10px] lg:gap-[40px]">
                <div className="relative w-full lg:w-[220px] shrink-0">
                  <button
                    ref={bankButtonRef}
                    type="button"
                    onClick={() => setBankOpen(!bankOpen)}
                    className="border border-gray3 rounded-[6px] lg:rounded-[8px] h-[48px] lg:h-[75px] pl-[24px] pr-[24px] lg:pl-[35px] lg:pr-[50px] text-[13px] lg:text-[22px] text-black w-full flex items-center justify-between"
                  >
                    <span className={recipient.bank ? "" : "text-[#999b9f]"}>{recipient.bank || "은행 선택"}</span>
                    <img src={bankOpen ? dropdownUp : dropdownDown} alt="" className="pointer-events-none size-[13px] lg:size-[24px]" />
                  </button>

                  {bankOpen && (
                    <div
                      style={{ height: isMobile ? 224 : bankDropdownHeight }}
                      className="thin-scrollbar absolute top-[calc(100%+8px)] lg:top-[calc(100%+10px)] left-0 w-full bg-white border border-gray3 rounded-[6px] lg:rounded-[8px] shadow-[0px_2px_16px_rgba(0,0,0,0.08)] box-border overflow-y-auto overflow-x-hidden pt-[16px] lg:pt-[20px] pb-[16px] lg:pb-[20px] pl-[20px] lg:pl-[35px] pr-[8px] lg:pr-[10px] flex flex-col gap-[8px] lg:gap-[10px] z-10"
                    >
                      {bankNames.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => {
                            setRecipient({ bank: b, accountNo: "", name: "" });
                            setBankOpen(false);
                          }}
                          className="text-left text-[13px] lg:text-[20px] text-black shrink-0 whitespace-nowrap -mx-[8px] lg:-mx-[10px] px-[8px] lg:px-[10px] hover:font-medium hover:text-green3"
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <BankAccountNumberInput
                  bank={recipient.bank}
                  value={recipient.accountNo}
                  onChange={handleAccountNo}
                  className="border border-gray3 rounded-[6px] lg:rounded-[8px] h-[48px] lg:h-[75px] w-full lg:w-auto lg:flex-1 py-[13px] px-[24px] lg:py-[25px] lg:px-[40px] text-[13px] lg:text-[22px] text-black placeholder:text-[#999b9f] disabled:bg-gray1 disabled:text-gray5"
                />
              </div>
              <p className="text-[12px] lg:text-[18px] text-[#999b9f] pl-[4px] lg:pl-[5px]">계좌번호 입력 시 예금주명이 표시돼요</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col h-auto lg:h-[689px] shrink-0 lg:items-end lg:justify-between gap-[16px] lg:gap-[20px]">
          <div
            className={`bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] h-auto lg:h-[550px] w-full lg:w-[670px] box-border pl-[24px] lg:pl-[70px] py-[19px] lg:py-[80px] flex flex-col gap-[16px] lg:gap-[40px] ${
              recentSentScrollable ? "pr-[24px] lg:pr-[5px]" : "pr-[24px] lg:pr-[70px]"
            }`}
          >
            <p className="text-[16px] lg:text-[26px] text-black shrink-0">최근 보낸 계좌</p>
            <div className="thin-scrollbar self-stretch lg:self-auto -mr-[24px] pr-[24px] lg:mr-0 lg:pr-0 flex flex-col gap-[13px] lg:gap-[30px] w-auto lg:w-full flex-1 min-h-0 overflow-y-auto">
              {sortedRecent.map((it) => {
                const idx = recentSent.indexOf(it);
                return (
                  <div key={idx} className="flex items-center justify-between gap-[16px] lg:gap-[20px] py-[4px] lg:py-[5px] shrink-0">
                    <button onClick={() => pickRecent(it)} className="text-left">
                      <p className="text-[14px] lg:text-[24px] text-black">{it.name}</p>
                      <p className="text-[13px] lg:text-[20px] text-[#747474]">{it.bank} {it.no}</p>
                    </button>
                    <button onClick={() => toggleFavorite(idx)} className="p-[10px] -my-[10px] lg:my-0 lg:p-0 lg:pr-[50px]">
                      <img src={it.favorite ? starY : star} alt="favorite" className="size-[14px] lg:size-[32px]" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            disabled={!canProceed}
            onClick={() => navigate("/transfer/amount", { state: { fromAccount, recipient } })}
            className={`rounded-[18px] lg:rounded-[23px] w-full h-[45px] lg:h-[70px] lg:w-[180px] text-[16px] lg:text-[26px] ${
              canProceed ? "bg-black text-white" : "bg-[#d9d9d9] text-white"
            }`}
          >
            다음
          </button>
        </div>
      </div>
    </PageLayout>
  );
}
