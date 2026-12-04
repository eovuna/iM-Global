import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import { remitCountries, recentRemitCountries } from "../../data/mockData";
import { languages } from "../../data/languages";
import fxBanks from "../../data/FXbank";
import flagMap from "../../data/flagMap";

import searchGray from "../../assets/icon/search_gray.png";
import dropdownDown from "../../assets/icon/dropdown_down.png";
import dropdownUp from "../../assets/icon/dropdown_up.png";

const COUNTRY_CURRENCY = Object.fromEntries(languages.map((l) => [l.country, l.currencyCode]));

const FX_BANKS_BY_COUNTRY = Object.fromEntries(fxBanks.map((fb) => [fb.country, fb.banks]));

const LANGUAGE_COUNTRIES = languages
  .filter((l) => l.language !== "영어" && l.country !== "대한민국")
  .map((l) => ({
    code: l.currencyCode,
    name: l.country,
    banks: FX_BANKS_BY_COUNTRY[l.country] || remitCountries.find((rc) => rc.name === l.country)?.banks || [],
  }));
const EXTRA_COUNTRIES = remitCountries.filter(
  (rc) => !LANGUAGE_COUNTRIES.some((l) => l.name === rc.name)
);
const ALL_COUNTRIES = [...LANGUAGE_COUNTRIES, ...EXTRA_COUNTRIES];

export default function RemitBank() {
  const location = useLocation();
  const navigate = useNavigate();
  const [country, setCountry] = useState(location.state?.country || null);
  const [recipient, setRecipient] = useState(
    location.state?.recipient || { name: "", bank: "", swift: "", accountNo: "" }
  );
  const [search, setSearch] = useState("");
  const [bankOpen, setBankOpen] = useState(false);

  const filteredCountries = ALL_COUNTRIES.filter(
    (c) => !search || c.name.includes(search) || c.code.toLowerCase().includes(search.toLowerCase())
  );
  const availableBanks = (country && FX_BANKS_BY_COUNTRY[country.name]) || country?.banks || [];

  const handleBankChange = (bankName) => {
    const bank = availableBanks.find((b) => b.name === bankName);
    setRecipient({ ...recipient, bank: bankName, swift: bank?.swift || "" });
  };

  const canProceed = country && recipient.name && recipient.bank && recipient.accountNo;

  return (
    <PageLayout title="해외송금">
      <div className="flex flex-col lg:flex-row h-auto lg:h-[689px] lg:items-center gap-[16px] lg:gap-[70px] w-full lg:w-[1620px] lg:pl-[40px]">
        <div className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] h-auto lg:h-[689px] w-full lg:w-[600px] box-border py-[19px] lg:py-[80px] px-[24px] lg:px-[70px] flex flex-col gap-[16px] lg:gap-[40px]">
          <div className="flex flex-col gap-[16px] lg:gap-[50px] w-full lg:w-[459px]">
            <p className="text-[16px] lg:text-[26px] text-black">어느 나라로 보내시나요?</p>
            <div className="border border-gray3 rounded-[6px] lg:rounded-[8px] py-[12px] lg:py-[15px] px-[20px] lg:px-[30px] flex items-center gap-[16px] lg:gap-[20px]">
              <img src={searchGray} alt="search" className="size-[13px] lg:size-[24px]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="국가 또는 통화 검색"
                className="outline-none flex-1 min-w-0 text-[13px] lg:text-[22px] text-gray7 placeholder:text-gray7"
              />
            </div>
          </div>
          <div className="flex flex-col gap-[12px] lg:gap-[15px] w-full">
            <p className="text-[14px] lg:text-[24px] text-gray7">최근 이용 국가</p>
            <div className="flex flex-wrap lg:flex-nowrap gap-[8px] lg:gap-[15px]">
              {recentRemitCountries.map((name) => {
                const c = remitCountries.find((rc) => rc.name === name);
                const currencyCode = COUNTRY_CURRENCY[name] || c?.code;
                return (
                  <button
                    key={name}
                    onClick={() => {
                      if (c) {
                        setCountry(c);
                        setBankOpen(false);
                      }
                    }}
                    className={`border border-gray3 rounded-[40px] lg:rounded-[50px] px-[14px] lg:px-[18px] py-[8px] lg:py-[10px] text-[12px] lg:text-[18px] text-black flex items-center gap-[10px] lg:gap-[12px] ${
                      country?.name === name ? "bg-gray1" : ""
                    }`}
                  >
                    {flagMap[currencyCode] && (
                      <img src={flagMap[currencyCode]} alt={name} className="size-[12px] lg:size-[28px] rounded-full" />
                    )}{" "}
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-col gap-[12px] lg:gap-[15px] w-full">
            <p className="text-[14px] lg:text-[24px] text-gray7">전체 국가</p>
            <div className="thin-scrollbar self-stretch lg:self-auto -mr-[24px] pr-[24px] lg:mr-0 lg:pr-0 flex flex-col gap-[6px] lg:gap-[8px] max-h-[133px] lg:max-h-[166px] overflow-y-auto">
              {filteredCountries.map((c) => (
                <button
                  key={c.code}
                  onClick={() => {
                    setCountry(c);
                    setBankOpen(false);
                  }}
                  className={`w-full lg:w-[calc(100%-40px)] h-[40px] lg:h-[50px] rounded-[16px] lg:rounded-[20px] border-b border-gray1 box-border px-[12px] lg:px-[15px] lg:mx-[20px] flex items-center justify-between text-left text-[13px] lg:text-[22px] text-black shrink-0 ${
                    country?.code === c.code ? "font-medium bg-gray1" : ""
                  }`}
                >
                  <span>{c.name} ({c.code})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col h-auto lg:h-[689px] gap-[16px] lg:gap-0 lg:items-end lg:justify-between w-full lg:w-[950px]">
          <div className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] h-auto lg:h-[590px] w-full lg:w-[950px] box-border py-[19px] lg:py-[80px] px-[24px] lg:px-[70px] flex flex-col gap-[16px] lg:gap-[40px]">
            <p className="text-[16px] lg:text-[26px] text-black">누구에게 보내시나요?</p>
            <div className="flex flex-col gap-[14px] lg:gap-[18px] w-full">
              <div className="flex flex-col gap-[10px] lg:gap-[13px] w-full">
                <p className="text-[13px] lg:text-[22px] font-normal text-black">수취인 이름(현지 표기)</p>
                <input
                  value={recipient.name}
                  onChange={(e) =>
                    setRecipient({ ...recipient, name: e.target.value.replace(/[^a-zA-Z\s]/g, "") })
                  }
                  placeholder="여권 영문명"
                  className="border border-gray3 rounded-[6px] lg:rounded-[8px] py-[16px] lg:py-[20px] px-[20px] lg:px-[30px] w-full text-[13px] lg:text-[20px] font-normal text-black placeholder:text-gray7 outline-none"
                />
              </div>
              <div className="flex flex-col lg:flex-row lg:items-center gap-[14px] lg:gap-[40px] w-full">
                <div className="flex flex-col gap-[10px] lg:gap-[13px] w-full lg:w-[506px] shrink-0">
                  <p className="text-[13px] lg:text-[22px] font-normal text-black">은행명</p>
                  <div className="relative w-full">
                    <button
                      type="button"
                      disabled={!country}
                      onClick={() => setBankOpen(!bankOpen)}
                      className="w-full border border-gray3 rounded-[6px] lg:rounded-[8px] py-[16px] lg:py-[20px] px-[20px] lg:px-[30px] flex items-center justify-between text-[13px] lg:text-[20px] font-normal text-gray7 disabled:cursor-not-allowed"
                    >
                      <span>{recipient.bank || (country ? "은행 선택" : "국가를 먼저 선택하세요")}</span>
                      <img src={bankOpen ? dropdownUp : dropdownDown} alt="" className="pointer-events-none size-[13px] lg:size-[24px]" />
                    </button>

                    {bankOpen && (
                      <div className="thin-scrollbar absolute top-[calc(100%+8px)] lg:top-[calc(100%+10px)] left-0 w-full max-h-[224px] lg:max-h-[280px] bg-white border border-gray3 rounded-[6px] lg:rounded-[8px] shadow-[0px_2px_16px_rgba(0,0,0,0.08)] box-border overflow-y-auto overflow-x-hidden pt-[16px] lg:pt-[20px] pb-[16px] lg:pb-[20px] pl-[20px] lg:pl-[30px] pr-[8px] lg:pr-[10px] flex flex-col gap-[8px] lg:gap-[10px] z-10">
                        {availableBanks.map((b) => (
                          <button
                            key={b.name}
                            type="button"
                            onClick={() => {
                              handleBankChange(b.name);
                              setBankOpen(false);
                            }}
                            className="text-left text-[13px] lg:text-[20px] text-black shrink-0 whitespace-nowrap -mx-[8px] lg:-mx-[10px] px-[8px] lg:px-[10px] hover:font-medium hover:text-green3"
                          >
                            {b.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-[10px] lg:gap-[13px] w-full lg:w-[250px] shrink-0">
                  <p className="text-[13px] lg:text-[21px] font-normal text-black">SWIFT 코드</p>
                  <input
                    value={recipient.swift}
                    readOnly
                    placeholder="은행 선택 시 자동 입력"
                    className="border border-gray3 rounded-[6px] lg:rounded-[8px] py-[16px] lg:py-[20px] px-[20px] lg:px-[30px] w-full text-[13px] lg:text-[20px] font-normal text-gray7 outline-none"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-[10px] lg:gap-[13px] w-full">
                <p className="text-[13px] lg:text-[22px] font-normal text-black">계좌번호</p>
                <input
                  value={recipient.accountNo}
                  onChange={(e) =>
                    setRecipient({ ...recipient, accountNo: e.target.value.replace(/\D/g, "") })
                  }
                  inputMode="numeric"
                  className="border border-gray3 rounded-[6px] lg:rounded-[8px] py-[16px] lg:py-[20px] px-[20px] lg:px-[30px] w-full text-[13px] lg:text-[20px] font-normal text-gray7 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex w-full gap-[10px] lg:w-auto lg:gap-[40px] items-center">
            <button
              onClick={() => navigate("/remit")}
              className="bg-white border border-gray4 rounded-[18px] lg:rounded-[23px] w-full h-[45px] lg:h-[70px] lg:w-[180px] text-[16px] lg:text-[26px] text-black"
            >
              취소
            </button>
            <button
              disabled={!canProceed}
              onClick={() => navigate("/remit/amount", { state: { country, recipient } })}
              className={`rounded-[18px] lg:rounded-[23px] w-full h-[45px] lg:h-[70px] lg:w-[180px] text-[16px] lg:text-[26px] text-white ${canProceed ? "bg-black" : "bg-[#d9d9d9]"}`}
            >
              다음
            </button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
