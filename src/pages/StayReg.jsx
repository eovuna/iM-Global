import { useMemo, useState } from "react";
import PageLayout from "../components/layout/PageLayout";
import { currentUser } from "../data/mockData";
import { visaTypes, findVisaPeriod, addPeriod } from "../data/VisaType";
import ToggleSwitch from "../components/ToggleSwitch";
import searchGray from "../assets/icon/search_gray.png";
import dropdownDown from "../assets/icon/dropdown_down.png";
import dropdownUp from "../assets/icon/dropdown_up.png";

const alphabets = Object.keys(visaTypes);

function computeDday(expiryDate) {
  const diffMs = expiryDate.getTime() - Date.now();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}.${m}.${d}`;
}

export default function StayReg() {
  const [visaOpen, setVisaOpen] = useState(false);
  const [visa, setVisa] = useState(currentUser.visa);
  const [confirmedVisa, setConfirmedVisa] = useState(currentUser.visa);
  const [activeLetter, setActiveLetter] = useState(null);
  const [search, setSearch] = useState("");
  const [notifyOn, setNotifyOn] = useState(false);
  const [expandedCodes, setExpandedCodes] = useState({});

  const toggleExpand = (code) =>
    setExpandedCodes((prev) => ({ ...prev, [code]: !prev[code] }));

  const period = findVisaPeriod(confirmedVisa);
  const expiryDate = period ? addPeriod(currentUser.issueDate, period) : null;
  const dday = expiryDate ? computeDday(expiryDate) : null;

  const visibleGroups = useMemo(() => {
    const letters = activeLetter ? [activeLetter] : alphabets;
    const result = {};
    letters.forEach((l) => {
      const items = visaTypes[l] || [];
      const filtered = search
        ? items.filter(
            (v) =>
              v.code.toLowerCase().includes(search.toLowerCase()) ||
              v.children?.some((c) => c.code.toLowerCase().includes(search.toLowerCase()))
          )
        : items;
      if (filtered.length) result[l] = filtered;
    });
    return result;
  }, [activeLetter, search]);

  return (
    <PageLayout title="체류 등록">
      <div className="flex flex-col lg:flex-row h-auto lg:h-[689px] lg:items-start gap-[16px] lg:gap-[70px] w-full lg:w-[1620px] lg:pl-[40px]">
        <div className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] h-auto lg:h-[689px] w-full lg:w-[928px] box-border py-[19px] lg:py-[40px] px-[24px] lg:px-[50px] flex flex-col gap-[16px] lg:gap-[40px]">
          <p className="text-[16px] lg:text-[26px] text-black">체류자격 등록</p>
          <div className="flex flex-col gap-[8px] lg:gap-[10px] lg:px-[30px] w-full lg:w-[827px]">
            <div className="flex items-center justify-between gap-[16px] lg:gap-[20px] relative w-full">
              <button
                onClick={() => setVisaOpen(!visaOpen)}
                className="border border-gray3 rounded-[6px] lg:rounded-[8px] h-[48px] lg:h-[60px] px-[20px] lg:px-[25px] flex items-center justify-between gap-[16px] lg:gap-[20px] w-full min-w-0 lg:w-[590px] text-[13px] lg:text-[22px] text-black"
              >
                <span className="shrink-0">{visa}</span>
                <img src={visaOpen ? dropdownUp : dropdownDown} alt="" className="pointer-events-none size-[13px] lg:size-[24px] shrink-0" />
              </button>
              <button
                onClick={() => setConfirmedVisa(visa)}
                className="bg-white border-[0.8px] border-gray4 rounded-[8px] lg:rounded-[10px] h-[48px] lg:h-[60px] w-[58px] shrink-0 lg:shrink lg:w-[110px] p-[8px] lg:p-[10px] box-border flex flex-col items-center justify-center text-[13px] lg:text-[22px] text-black"
              >
                확인
              </button>

              {visaOpen && (
                <div className="absolute top-[52px] lg:top-[65px] left-0 w-full lg:w-[590px] h-[min(358px,56vh)] lg:h-[448px] bg-white border-[0.8px] border-gray3 rounded-[6px] lg:rounded-[8px] shadow-[0px_2px_16px_rgba(0,0,0,0.08)] box-border z-10 flex flex-col gap-[13px] lg:gap-[37px]">
                  <div className="self-stretch border-b border-gray3 h-[48px] lg:h-[60px] px-[20px] lg:px-[30px] flex items-center gap-[16px] lg:gap-[20px] shrink-0">
                    <img src={searchGray} alt="search" className="size-[13px] lg:size-[24px]" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="코드로 검색"
                      className="w-full text-[13px] lg:text-[22px] text-black placeholder:text-gray5 outline-none bg-transparent"
                    />
                  </div>
                  <div className="self-stretch pb-[6px] lg:pb-[8px] px-[20px] lg:px-[32px] border-b border-gray3 flex flex-wrap items-center gap-x-[11px] gap-y-[5px] lg:flex-nowrap lg:gap-[20px] text-[13px] lg:text-[20px] text-gray6 shrink-0">
                    <button
                      onClick={() => setActiveLetter(null)}
                      className={!activeLetter ? "text-black font-medium" : ""}
                    >
                      전체
                    </button>
                    {alphabets.map((l) => (
                      <button
                        key={l}
                        onClick={() => setActiveLetter(l)}
                        className={activeLetter === l ? "text-black font-medium" : ""}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                  <div className="thin-scrollbar flex flex-col gap-[12px] lg:gap-[15px] pb-[16px] lg:pb-[20px] pl-[20px] lg:pl-[30px] pr-[20px] lg:pr-[30px] flex-1 min-h-0 overflow-y-auto">
                    {Object.entries(visibleGroups).map(([letter, items]) => (
                      <div key={letter} className="flex flex-col gap-[12px] lg:gap-[15px]">
                        {items.map((v) => (
                          <div key={v.code} className="flex flex-col gap-[12px] lg:gap-[15px]">
                            <div className="flex items-center justify-between w-full text-[13px] lg:text-[20px] text-black py-[3px] lg:py-1">
                              <button
                                onClick={() => {
                                  if (!v.children) {
                                    setVisa(v.code);
                                    setVisaOpen(false);
                                  } else {
                                    toggleExpand(v.code);
                                  }
                                }}
                                className={`flex items-center gap-[10px] lg:gap-[20px] text-left ${
                                  v.children ? "" : "hover:font-medium hover:text-green3"
                                }`}
                              >
                                <span>{v.code}</span>
                                <span>{v.name}</span>
                              </button>
                              {v.children && (
                                <button onClick={() => toggleExpand(v.code)}>
                                  <img
                                    src={expandedCodes[v.code] ? dropdownUp : dropdownDown}
                                    alt=""
                                    className="pointer-events-none size-[12px] lg:size-[20px]"
                                  />
                                </button>
                              )}
                            </div>
                            {v.children && expandedCodes[v.code] && (
                              <div className="flex flex-col gap-[12px] lg:gap-[15px]">
                                {v.children.map((c) => (
                                  <button
                                    key={c.code}
                                    onClick={() => {
                                      setVisa(c.code);
                                      setVisaOpen(false);
                                    }}
                                    className="flex items-center gap-[10px] lg:gap-[20px] text-left w-full text-[13px] lg:text-[20px] text-black py-[3px] lg:py-1 pl-[20px] lg:pl-[30px] hover:font-medium hover:text-green3"
                                  >
                                    <span>{c.code}</span>
                                    <span>{c.name}</span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[16px] lg:gap-0 lg:h-[689px] lg:justify-between">
          <div className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] h-auto lg:h-[350px] w-full lg:w-[609px] box-border py-[19px] lg:py-[40px] px-[24px] lg:px-[50px] flex flex-col gap-[13px] lg:gap-[25px]">
            <p className="text-[16px] lg:text-[26px] text-black">체류정보</p>
            <div className="flex flex-col gap-[6px] lg:gap-[8px] lg:px-[30px] w-full lg:w-[508px] text-[13px] lg:text-[22px] text-black">
              {[
                ["성명", currentUser.name],
                ["국가/지역", currentUser.country],
                ["체류자격", confirmedVisa],
                ["외국인등록번호", currentUser.registrationNo],
                ["발급일자", currentUser.issueDate.replaceAll("-", ".")],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-[8px] lg:gap-[10px]">
                  <span className="whitespace-nowrap shrink-0">{k}</span>
                  <span className="text-right lg:w-[180px] shrink-0 whitespace-nowrap">{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] h-auto lg:h-[290px] w-full lg:w-[609px] box-border pt-[19px] lg:pt-[60px] pb-[19px] lg:pb-[40px] px-[24px] lg:px-[50px] flex flex-col justify-center">
            <div className="flex flex-col gap-[16px] lg:gap-[20px] items-center w-full lg:w-[508px]">
              <div className="flex items-center justify-between w-full">
                <p className="text-[16px] lg:text-[26px] text-black">체류 만료일</p>
                <div className="flex items-center gap-[8px] lg:gap-[10px]">
                  <span className="text-[13px] lg:text-[20px] text-gray6">알림 설정</span>
                  <ToggleSwitch on={notifyOn} onClick={() => setNotifyOn(!notifyOn)} className="w-[48px] lg:w-[60px] h-[27px] lg:h-[34px]" />
                </div>
              </div>
              <div className="flex flex-col gap-[4px] lg:gap-[5px] items-center text-center">
                <p className="text-[21px] lg:text-[35px] font-semibold text-black">D - {dday}</p>
                <p className="lg:w-[305px] text-[13px] lg:text-[20px] text-gray6 flex items-center justify-center">
                  {expiryDate ? formatDate(expiryDate) : "-"} 만료
                </p>
              </div>
            </div>
            <p className={`text-[11px] lg:text-[14px] text-gray7 text-left mt-[16px] lg:mt-[20px] ${notifyOn ? "" : "invisible"}`}>
              등록된 비자 코드별로 정해진 시점에 문자로 알림이 가요.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
