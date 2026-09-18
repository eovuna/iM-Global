// 체류자격(비자) 전체 코드 목록 (알파벳별 그룹, 하위 세부코드는 children으로)
export const visaTypes = {
  C: [
    { code: "C-1", name: "일시취재", period: "90일" },
    {
      code: "C-3",
      name: "단기방문",
      period: "90일",
      children: [
        { code: "C-3-1", name: "단기일반" },
        { code: "C-3-2", name: "단체관광등" },
        { code: "C-3-3", name: "의료관광" },
        { code: "C-3-4", name: "일반상용" },
        { code: "C-3-5", name: "협정단기상용" },
        { code: "C-3-6", name: "단기상용" },
        { code: "C-3-8", name: "동포방문" },
        { code: "C-3-9", name: "일반관광" },
        { code: "C-3-10", name: "순수환승" },
      ],
    },
    { code: "C-4", name: "단기취업", period: "90일" },
  ],
  D: [
    { code: "D-1", name: "문화예술", period: "2년" },
    {
      code: "D-2",
      name: "유학",
      period: "2년",
      children: [
        { code: "D-2-1", name: "전문학사" },
        { code: "D-2-2", name: "학사유학" },
        { code: "D-2-3", name: "석사유학" },
        { code: "D-2-4", name: "박사유학" },
        { code: "D-2-5", name: "연구유학" },
        { code: "D-2-6", name: "교환학생" },
      ],
    },
    {
      code: "D-3",
      name: "기술연수",
      period: "2년",
      children: [
        { code: "D-3-11", name: "해외직접" },
        { code: "D-3-12", name: "기술수출" },
        { code: "D-3-13", name: "플랜트수출" },
      ],
    },
    {
      code: "D-4",
      name: "일반연수",
      period: "2년",
      children: [
        { code: "D-4-1", name: "대학부설어학원연수" },
        { code: "D-4-2", name: "기타기관연수" },
        { code: "D-4-3", name: "초중고생" },
        { code: "D-4-5", name: "한식조리연수" },
        { code: "D-4-6", name: "사설기관연수" },
        { code: "D-4-7", name: "외국어연수" },
      ],
    },
    { code: "D-5", name: "취재", period: "2년" },
    { code: "D-6", name: "종교", period: "2년" },
    {
      code: "D-7",
      name: "주재",
      period: "3년",
      children: [
        { code: "D-7-1", name: "외국기업" },
        { code: "D-7-2", name: "내국기업" },
        { code: "D-7-91", name: "FTA전근" },
        { code: "D-7-92", name: "FTA계약" },
      ],
    },
    {
      code: "D-8",
      name: "기업투자",
      period: "5년",
      children: [
        { code: "D-8-1", name: "법인에 투자" },
        { code: "D-8-2", name: "벤처기업" },
        { code: "D-8-3", name: "개인기업투자" },
        { code: "D-8-4", name: "기술창업" },
        { code: "D-8-91", name: "FTA전근" },
      ],
    },
    {
      code: "D-9",
      name: "무역경영",
      period: "3년",
      children: [
        { code: "D-9-1", name: "무역고유거래" },
        { code: "D-9-2", name: "수출설비" },
        { code: "D-9-3", name: "선박설비" },
        { code: "D-9-4", name: "경영영리사업" },
      ],
    },
    {
      code: "D-10",
      name: "구직",
      period: "2년",
      children: [
        { code: "D-10-1", name: "구직활동" },
        { code: "D-10-2", name: "기술창업활동" },
      ],
    },
  ],
  E: [
    { code: "E-1", name: "교수", period: "5년" },
    {
      code: "E-2",
      name: "회화지도",
      period: "2년",
      children: [
        { code: "E-2-1", name: "일반회화강사" },
        { code: "E-2-2", name: "학교보조교사" },
        { code: "E-2-91", name: "FTA영어" },
      ],
    },
    { code: "E-3", name: "연구", period: "5년" },
    { code: "E-4", name: "기술지도", period: "5년" },
    { code: "E-5", name: "전문직업", period: "5년" },
    {
      code: "E-6",
      name: "예술흥행",
      period: "2년",
      children: [
        { code: "E-6-1", name: "예술연예" },
        { code: "E-6-2", name: "호텔유흥" },
        { code: "E-6-3", name: "운동" },
      ],
    },
    {
      code: "E-7",
      name: "특정활동",
      period: "3년",
      children: [
        { code: "E-7-1", name: "특정활동" },
        { code: "E-7-91", name: "FTA독립" },
      ],
    },
    {
      code: "E-9",
      name: "비전문취업",
      period: "3년",
      children: [
        { code: "E-9-1", name: "제조업" },
        { code: "E-9-2", name: "건설업" },
        { code: "E-9-3", name: "농업" },
        { code: "E-9-4", name: "어업" },
        { code: "E-9-5", name: "서비스업" },
        { code: "E-9-9", name: "임업" },
        { code: "E-9-10", name: "광업" },
      ],
    },
    {
      code: "E-10",
      name: "선원취업",
      period: "3년",
      children: [
        { code: "E-10-1", name: "내항선원" },
        { code: "E-10-2", name: "어선원" },
        { code: "E-10-3", name: "순항선원" },
      ],
    },
  ],
  F: [
    {
      code: "F-1",
      name: "방문동거",
      period: "2년",
      children: [
        { code: "F-1-3", name: "외교동거" },
        { code: "F-1-5", name: "결혼이민자 부모 및 가족" },
        { code: "F-1-9", name: "동포배우자등" },
        { code: "F-1-13", name: "유학생부모" },
        { code: "F-1-21", name: "외교가사보조" },
        { code: "F-1-22", name: "고액가사보조" },
        { code: "F-1-23", name: "첨단가사보조" },
        { code: "F-1-24", name: "전문가사보조" },
      ],
    },
    {
      code: "F-2",
      name: "거주",
      period: "5년",
      children: [
        { code: "F-2-1", name: "국민 미성년자녀·영주자 배우자 등" },
        { code: "F-2-2", name: "국민자녀" },
        { code: "F-2-3", name: "영주자가족" },
        { code: "F-2-4", name: "난민인정자" },
        { code: "F-2-5", name: "외국인투자자(50만불 이상)" },
        { code: "F-2-6", name: "영주자격 상실자 중 특례" },
        { code: "F-2-7", name: "5년 이상 장기체류자" },
        { code: "F-2-8", name: "비전문/선원/방문취업 장기근속자" },
        { code: "F-2-9", name: "공무원 임용자" },
        { code: "F-2-99", name: "점수제 우수인재(나이·학력·소득 기준)" },
      ],
    },
    { code: "F-3", name: "동반", period: "5년" },
    {
      code: "F-4",
      name: "재외동포",
      period: "3년",
      children: [
        { code: "F-4-11", name: "재외동포본인" },
        { code: "F-4-12", name: "재외동포 직계가족" },
        { code: "F-4-13", name: "D·E계열 6개월이상 체류자" },
        { code: "F-4-14", name: "대학 졸업자" },
        { code: "F-4-15", name: "OECD영주자" },
        { code: "F-4-16", name: "법인대표 등" },
        { code: "F-4-17", name: "10만불 기업가" },
        { code: "F-4-18", name: "다국적기업" },
        { code: "F-4-19", name: "동포단체대표" },
        { code: "F-4-20", name: "공무원 등" },
        { code: "F-4-21", name: "교원" },
        { code: "F-4-25", name: "60세이상자" },
      ],
    },
    {
      code: "F-6",
      name: "결혼이민",
      period: "3년",
      children: [
        { code: "F-6-1", name: "국민배우자" },
        { code: "F-6-2", name: "자녀양육" },
        { code: "F-6-3", name: "혼인단절 피해자" },
      ],
    },
  ],
  G: [
    {
      code: "G-1",
      name: "기타",
      period: "1년",
      children: [
        { code: "G-1-6", name: "난민신청자" },
        { code: "G-1-10", name: "치료요양" },
        { code: "G-1-13", name: "소송수행자" },
        { code: "G-1-14", name: "그 외 인도적 체류자" },
      ],
    },
  ],
  H: [
    { code: "H-1", name: "관광취업", period: "1년6개월" },
    {
      code: "H-2",
      name: "방문취업",
      period: "3년",
      children: [
        { code: "H-2-1", name: "연고방취" },
        { code: "H-2-2", name: "유학방취" },
        { code: "H-2-5", name: "추첨방취" },
        { code: "H-2-7", name: "만기방취" },
      ],
    },
    { code: "H-7", name: "특례활동", period: "3년" },
  ],
};

// 체류자격 코드로 기간("2년"/"90일"/"1년6개월")을 조회 (하위코드는 상위코드 기간을 따름)
export function findVisaPeriod(code) {
  for (const group of Object.values(visaTypes)) {
    for (const v of group) {
      if (v.code === code) return v.period;
      if (v.children?.some((c) => c.code === code)) return v.period;
    }
  }
  return null;
}

// 발급일에 기간을 더해 만료일 계산
export function addPeriod(issueDate, period) {
  const date = new Date(issueDate);
  const year = period.match(/(\d+)년/);
  const month = period.match(/(\d+)개월/);
  const day = period.match(/(\d+)일/);
  if (year) date.setFullYear(date.getFullYear() + Number(year[1]));
  if (month) date.setMonth(date.getMonth() + Number(month[1]));
  if (day) date.setDate(date.getDate() + Number(day[1]));
  return date;
}
