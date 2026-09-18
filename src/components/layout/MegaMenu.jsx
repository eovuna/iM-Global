import { Link } from "react-router-dom";

const menus = {
  finance: [
    {
      title: "계좌",
      to: "/account",
      links: [
        { label: "계좌", to: "/account" },
        { label: "이체", to: "/transfer" },
      ],
    },
    {
      title: "외환",
      to: "/exchange",
      links: [
        { label: "해외송금", to: "/remit" },
        { label: "환율 조회", to: "/exchange" },
      ],
    },
    { title: "금융상품몰", external: true, url: "https://www.imbank.co.kr/com_ebz_fpm_sub_main.jsp" },
    { title: "고객센터", external: true, url: "https://www.imbank.co.kr/com_ebz_hlp_sub_main.jsp" },
  ],
  stay: [
    {
      title: "체류 등록",
      to: "/stay-registration",
      links: [
        { label: "체류자격 등록", to: "/stay-registration" },
        { label: "체류정보 조회", to: "/stay-registration" },
        { label: "만료 예정 알림", to: "/stay-registration" },
      ],
    },
    {
      title: "체류 챗봇",
      to: "/stay-chat",
      links: [],
    },
  ],
};

// 페이지 이동되는(클릭 가능한) 검정 텍스트: hover 시 왼쪽→오른쪽으로 밑줄이 슬라이드
const UNDERLINE =
  "relative after:content-[''] after:absolute after:-bottom-[4px] after:left-0 after:h-[2px] after:w-0 after:bg-black after:transition-[width] after:duration-300 hover:after:w-full";

export default function MegaMenu({ openMenu, onClose }) {
  if (!openMenu) return null;
  const columns = menus[openMenu];

  return (
    <div className="absolute top-full left-0 w-full border-t border-[#f1f1f1] z-20">
      <style>{`
        @keyframes lineIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div className="absolute top-0 inset-x-0 w-full h-[720px] bg-gradient-to-b from-white to-white/0 pointer-events-none" />
      <div key={openMenu} className="relative flex gap-[100px] pt-[24px] pb-[40px] pl-[420px] pr-[220px]">
        {columns.map((col) => (
          <div
            key={col.title}
            className={`flex flex-col gap-[25px] shrink-0 ${openMenu === "finance" ? "w-[100px]" : "w-[140px]"}`}
          >
            {col.external ? (
              <a
                href={col.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-block w-fit text-[25px] text-black cursor-pointer whitespace-nowrap animate-[lineIn_0.2s_ease-out] ${UNDERLINE}`}
              >
                {col.title}
              </a>
            ) : (
              <>
                <Link
                  to={col.to}
                  onClick={onClose}
                  className={`inline-block w-fit text-[25px] text-black whitespace-nowrap animate-[lineIn_0.2s_ease-out] ${UNDERLINE}`}
                >
                  {col.title}
                </Link>
                <div className="flex flex-col gap-[10px] text-[21px] text-[#838383]">
                  {col.links.map((l, i) => (
                    <span
                      key={l.label}
                      className="cursor-default whitespace-nowrap animate-[lineIn_0.2s_ease-out]"
                      style={{ animationDelay: `${(i + 1) * 70}ms`, animationFillMode: "backwards" }}
                    >
                      {l.label}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
