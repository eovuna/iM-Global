export const menus = {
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
