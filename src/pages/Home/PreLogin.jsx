import { useRef, useState } from "react";
import Header from "../../components/layout/Header";
import { useExchangeRates, formatFetchedAt } from "../../hooks/useExchangeRates";
import { languages } from "../../data/languages";
import { mainCurrencies } from "../../data/mockData";
import flagMap from "../../data/flagMap";
import mic from "../../assets/icon/mic.png";
import swapIcon from "../../assets/icon/swap.png";
import volume from "../../assets/icon/volume.png";
import rotateRight from "../../assets/icon/rotate-right.png";
import exchangeUp from "../../assets/icon/exchange_up.png";
import exchangeDown from "../../assets/icon/exchange_down.png";
import dropdownDown from "../../assets/icon/dropdown_down.png";
import dropdownUp from "../../assets/icon/dropdown_up.png";

const LANG_FLAGS = Object.fromEntries(languages.map((l) => [l.language, flagMap[l.currencyCode]]));
const LANG_CODES = Object.fromEntries(languages.map((l) => [l.language, l.languageCode]));

function LangSelect({ value, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full h-[60px] lg:w-[233px] lg:h-[68px]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full h-full bg-white border border-[#d9d9d9] rounded-[10px] box-border flex items-center justify-between pt-[13px] pb-[15px] pl-[15px] pr-[10px] gap-[20px] text-[16px] lg:text-[20px] text-black"
      >
        <div className="flex items-center gap-[18px] shrink-0">
          <img src={LANG_FLAGS[value]} alt="" className="size-[36px] lg:size-[45.4px] rounded-full object-cover border-[0.5px] border-gray1" />
          <span>{value}</span>
        </div>
        <img src={open ? dropdownUp : dropdownDown} alt="" className="size-[24px] shrink-0" />
      </button>

      {open && (
        <div className="thin-scrollbar absolute top-[calc(100%+10px)] left-0 w-full h-[280px] bg-white border border-[#d9d9d9] rounded-[10px] shadow-[0px_2px_16px_rgba(0,0,0,0.08)] box-border overflow-y-auto overflow-x-hidden pt-[15px] pb-[15px] pl-[15px] pr-[10px] flex flex-col gap-[15px] z-10">
          {languages.map((l) => (
            <button
              key={l.language}
              type="button"
              onClick={() => {
                onChange({ target: { value: l.language } });
                setOpen(false);
              }}
              className="flex items-center gap-[18px] text-left text-[16px] lg:text-[20px] text-black shrink-0 whitespace-nowrap hover:font-medium hover:text-green3"
            >
              <img src={LANG_FLAGS[l.language]} alt="" className="w-[29px] h-[29px] rounded-full object-cover border-[0.5px] border-gray1 shrink-0" />
              <span>{l.language}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function VoiceRecorder({ recording, onToggle }) {
  return (
    <div className="flex flex-col items-center gap-[40px] w-full pt-[40px] lg:gap-[100px] lg:w-[425px] lg:pt-[70px]">
      <button
        onClick={onToggle}
        className="relative flex items-center justify-center rounded-full transition-all duration-300 size-[200px] lg:size-[327px]"
      >
        <span
          className={`absolute inset-0 rounded-full blur-[40px] ${
            recording ? "bg-[#00C4A6]/70" : "bg-[#9FE8DC]"
          }`}
        />
        {recording && (
          <>
            <style>{`
              @keyframes voiceRipple {
                0%, 100% { transform: translate(-50%, -50%) scale(0.7); opacity: 0.1; }
                50% { transform: translate(-50%, -50%) scale(1.35); opacity: 0.5; }
              }
            `}</style>
            <span className="absolute inset-0 scale-[0.6] lg:scale-100">
              {[
                { size: 8, blur: 2, delay: 0 },
                { size: 10, blur: 4, delay: 100 },
                { size: 24, blur: 6, delay: 200 },
                { size: 55, blur: 9, delay: 300 },
                { size: 90, blur: 13, delay: 400 },
                { size: 140, blur: 17, delay: 500 },
                { size: 200, blur: 20, delay: 600 },
                { size: 290, blur: 22, delay: 700 },
              ].map(({ size, blur, delay }) => (
                <span
                  key={size}
                  className="absolute top-1/2 left-1/2 rounded-full bg-[#00C4A6]/70"
                  style={{
                    width: size,
                    height: size,
                    filter: `blur(${blur}px)`,
                    animation: "voiceRipple 1.5s ease-in-out infinite",
                    animationDelay: `${delay}ms`,
                    animationFillMode: "backwards",
                  }}
                />
              ))}
            </span>
          </>
        )}
        <img src={mic} alt="mic" className="size-[45px] z-10" />
      </button>
      <p className="font-normal text-[16px] lg:text-[22px] text-black text-center">
        {recording ? "듣고 있어요..." : "마이크를 클릭하고 말해주세요"}
      </p>
    </div>
  );
}

function TranslationPanel({ source, setSource, target, setTarget, inputText, setInputText }) {
  const swap = () => {
    setSource(target);
    setTarget(source);
  };

  return (
    <div className="flex flex-col gap-[16px] lg:gap-[25px] w-full lg:w-[533px]">
      <div className="flex flex-col lg:flex-row gap-[12px] lg:gap-[18px] items-center justify-center">
        <LangSelect value={source} onChange={(e) => setSource(e.target.value)} />
        <button onClick={swap}>
          <img src={swapIcon} alt="swap" className="size-[35px] rotate-90 lg:rotate-0" />
        </button>
        <LangSelect value={target} onChange={(e) => setTarget(e.target.value)} />
      </div>
      <div className="relative w-full h-[215px] box-border rounded-[13px] bg-white border border-[#d9d9d9] flex items-center pt-[20px] pb-[20px] pl-[16px] lg:pl-[30px] pr-[5px]">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="번역할 내용 입력, 말하기"
          className="w-full h-[111px] bg-transparent outline-none resize-none font-normal text-[16px] lg:text-[20px] text-black placeholder:text-gray5"
        />
        <img src={volume} alt="volume" className="absolute bottom-[20px] right-[46px] w-[25px] h-[25px]" />
      </div>
      <div className="relative w-full h-[215px] box-border rounded-[13px] bg-[#f1f1f1] flex items-center pt-[20px] pb-[20px] pl-[16px] lg:pl-[30px] pr-[5px]">
        <img src={volume} alt="volume" className="absolute bottom-[20px] right-[46px] w-[25px] h-[25px]" />
      </div>
    </div>
  );
}

function TranslateSection() {
  const [source, setSource] = useState("한국어");
  const [target, setTarget] = useState("베트남어");
  const [inputText, setInputText] = useState("");
  const [recording, setRecording] = useState(false);
  const recognitionRef = useRef(null);

  const toggleRecording = () => {
    if (recording) {
      recognitionRef.current?.stop();
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("이 브라우저는 음성 인식을 지원하지 않아요.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = LANG_CODES[source] || "ko";
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.onresult = (e) => {
      let text = "";
      for (let i = 0; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
      }
      setInputText(text);
    };
    recognition.onend = () => setRecording(false);
    recognition.onerror = () => setRecording(false);
    recognitionRef.current = recognition;
    recognition.start();
    setRecording(true);
  };

  return (
    <>
      <VoiceRecorder recording={recording} onToggle={toggleRecording} />
      <TranslationPanel
        source={source}
        setSource={setSource}
        target={target}
        setTarget={setTarget}
        inputText={inputText}
        setInputText={setInputText}
      />
    </>
  );
}

export function ExchangeRateWidget() {
  const { rates, fetchedAt, loading, error, refresh } = useExchangeRates();
  const homeRates = mainCurrencies.map((code) => rates.find((r) => r.currencyCode === code)).filter(Boolean);

  return (
    <div className="bg-white border border-[#e2e2e2] rounded-[23px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] py-[20px] px-[16px] lg:px-[30px] flex flex-col gap-[17px] w-full lg:w-[422px] h-auto lg:h-[300px] shrink-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[20px] text-[15px] lg:text-[18px]">
          <span className="text-[#838383]">{fetchedAt ? formatFetchedAt(fetchedAt) : loading ? "불러오는 중..." : "-"}</span>
          <span className="font-medium text-black">기본 환율</span>
        </div>
        <button onClick={refresh}>
          <img src={rotateRight} alt="refresh" className="size-[18px]" />
        </button>
      </div>
      {error ? (
        <p className="text-[16px] text-[#b91f1f]">{error}</p>
      ) : (
        <div className="flex flex-col gap-[16px]">
          {homeRates.map((r) => (
            <div key={r.currencyCode} className="flex items-center">
              <img
                src={flagMap[r.currencyCode]}
                alt={r.currencyCode}
                className="size-[40px] rounded-full border-[0.5px] border-gray1"
              />
              <div className="flex flex-1 lg:flex-none items-center ml-[12px] lg:ml-[29px]">
                <div className="flex flex-1 lg:flex-none items-center lg:w-[169px]">
                  <span className="font-medium text-[15px] lg:text-[18px] text-black lg:w-[110px]">{r.currencyName}</span>
                  <span className="text-[15px] lg:text-[18px] text-black flex-1 text-right">{r.dealBaseRate}</span>
                </div>
                <span
                  className={`flex items-center gap-[4px] ml-[8px] lg:gap-[11px] text-[15px] lg:text-[18px] font-normal lg:ml-[25px] ${
                    r.dir === "up" ? "text-[#b91f1f]" : "text-[#1f4eb9]"
                  }`}
                >
                  <img src={r.dir === "up" ? exchangeUp : exchangeDown} alt={r.dir} className="size-[24px]" />
                  <span className="w-[50px] text-right">{r.diff.toFixed(2)}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Footer() {
  return (
    <div className="flex flex-col gap-2 text-[16px] text-black pt-6">
      <div className="flex gap-4 lg:gap-10">
        <span className="w-[60px] shrink-0 whitespace-nowrap">본점</span>
        <span>대구광역시 수성구 달구벌대로 2310(수성동2가, 아이엠뱅크 본점)</span>
      </div>
      <div className="flex gap-4 lg:gap-10">
        <span className="w-[60px] shrink-0 whitespace-nowrap">대표전화</span>
        <span>1566-5050 / 1588-5050</span>
      </div>
      <div>Copyright © iM GROUND, All Rights Reserved.</div>
    </div>
  );
}

export { TranslateSection, Footer };

export default function PreLogin() {
  return (
    <div className="min-h-screen lg:min-h-[1080px] bg-white">
      <Header />
      <div className="px-[16px] pt-[20px] pb-[40px] flex flex-col gap-[20px] lg:max-w-[1920px] lg:mx-auto lg:pt-[30px] lg:pb-[80px] lg:px-[130px] lg:gap-[41px]">
        <div className="flex flex-col gap-[20px] lg:flex-row lg:gap-[55px] lg:items-start">
          <div className="bg-white border border-[#e2e2e2] rounded-[23px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] p-[20px] flex flex-col gap-[30px] lg:p-[55px] lg:flex-row lg:gap-0 lg:items-start justify-between w-full lg:w-[1168px]">
            <TranslateSection />
          </div>
          <ExchangeRateWidget />
        </div>
        <Footer />
      </div>
    </div>
  );
}
