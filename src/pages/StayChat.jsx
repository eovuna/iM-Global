import { useEffect, useRef, useState } from "react";
import PageLayout from "../components/layout/PageLayout";
import chatData from "../data/stayChatData.json";
import dropdownDown from "../assets/icon/dropdown_down.png";
import dropdownUp from "../assets/icon/dropdown_up.png";

const { shared, visas } = chatData;
const { sido_list, region_dropdown_index, offices_by_name } = shared.office_lookup;

const REGISTERED_ADDRESS = { sido: "서울특별시", sigungu: "강남구" };

function interpolate(text, ctx) {
  if (!text) return text;
  return text.replace(/{{(\w+)}}/g, (_, key) => ctx[key] ?? "");
}

function getNode(flow, id) {
  return flow.find((n) => n.id === id);
}

function matchOffice(sido, sigungu) {
  const entry = region_dropdown_index[sido]?.find((r) => r.시군구 === sigungu);
  if (!entry) return null;
  return { name: entry.대표_관할청, ...offices_by_name[entry.대표_관할청] };
}

function filterDocuments(docs, path, reemployment) {
  return docs.filter((d) => {
    if (!d.applies_to?.includes(path)) return false;
    if (d.id === "employment_period_extension_confirmation" && !reemployment) return false;
    return true;
  });
}

function DocumentCard({ doc }) {
  return (
    <div className="border border-gray3 rounded-[8px] lg:rounded-[10px] py-[11px] lg:py-[14px] px-[24px] lg:px-[20px] flex flex-col gap-[5px] lg:gap-[6px] min-w-0">
      <p className="text-[13px] lg:text-[20px] font-medium text-black break-words">
        {doc.name}
        {doc.downloadable_asset_ref && (
          <span className="ml-[8px] lg:ml-[10px] inline-flex flex-wrap gap-[6px] lg:gap-[8px]">
            {shared.application_form_asset.download_links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] lg:text-[16px] font-normal text-green3 underline break-words"
              >
                {l.label} ↗
              </a>
            ))}
          </span>
        )}
      </p>
      {doc.examples && (
        <p className="text-[12px] lg:text-[16px] text-gray6 break-words">예시: {doc.examples.join(", ")}</p>
      )}
      {doc.how_to_obtain && <p className="text-[12px] lg:text-[17px] text-gray7 break-words">{doc.how_to_obtain}</p>}
      {doc.obtain_by_example && (
        <div className="flex flex-col gap-[3px] lg:gap-[4px]">
          {Object.entries(doc.obtain_by_example).map(([example, howTo]) => (
            <p key={example} className="text-[12px] lg:text-[15px] text-gray7 break-words">
              <span className="font-medium text-black">{example}</span> — {howTo}
            </p>
          ))}
        </div>
      )}
      {doc.note && <p className="text-[12px] lg:text-[16px] text-gray6 break-words">{doc.note}</p>}
      {doc.conditional && <p className="text-[12px] lg:text-[16px] text-[#b91f1f] break-words">{doc.conditional}</p>}
      {doc.validity && <p className="text-[12px] lg:text-[15px] text-gray5 break-words">유효기간: {doc.validity}</p>}
    </div>
  );
}

function Accordion({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-gray3 rounded-[11px] lg:rounded-[14px] overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-[13px] lg:gap-[16px] py-[14px] lg:py-[18px] px-[24px] lg:px-[40px] text-[13px] lg:text-[22px] font-medium text-black"
      >
        <span className="min-w-0 break-words text-left">{title}</span>
        <img src={open ? dropdownUp : dropdownDown} alt="" className="size-[12px] lg:size-[20px] shrink-0" />
      </button>
      {open && <div className="pb-[18px] lg:pb-[22px] px-[24px] lg:px-[40px] flex flex-col gap-[10px] lg:gap-[12px] text-[12px] lg:text-[18px] text-black min-w-0">{children}</div>}
    </div>
  );
}

function BotBubble({ children }) {
  return (
    <div className="max-w-[576px] lg:max-w-[720px] bg-gray1 rounded-[13px] lg:rounded-[16px] rounded-tl-[3px] lg:rounded-tl-[4px] py-[13px] lg:py-[16px] px-[18px] lg:px-[22px] text-[13px] lg:text-[19px] text-black whitespace-pre-wrap break-words leading-relaxed">
      {children}
    </div>
  );
}

function UserBubble({ children }) {
  return (
    <div className="self-end max-w-[576px] lg:max-w-[720px] bg-green3 text-white rounded-[13px] lg:rounded-[16px] rounded-tr-[3px] lg:rounded-tr-[4px] py-[13px] lg:py-[16px] px-[18px] lg:px-[22px] text-[13px] lg:text-[19px] break-words">
      {children}
    </div>
  );
}

function VisaPicker({ onPick }) {
  return (
    <div className="w-full lg:w-[827px] mx-auto flex flex-col items-center gap-[13px] lg:gap-[30px] text-center">
      <p className="text-[13px] lg:text-[22px] text-gray6">연장하실 체류자격을 선택해주세요.</p>
      <div className="flex flex-col gap-[8px] lg:gap-[10px] w-full">
        <p className="text-[13px] lg:text-[20px] text-gray6 text-left">D-2 (유학)</p>
        <div className="flex flex-wrap gap-[8px] lg:gap-[10px]">
          {visas["D-2"].subtype_catalog.map((s) => (
            <button
              key={s.code}
              onClick={() => onPick("D-2", s.code)}
              className="border border-gray3 rounded-[8px] lg:rounded-[10px] py-[10px] lg:py-[12px] px-[14px] lg:px-[18px] text-[12px] lg:text-[18px] text-black hover:border-green3 hover:text-green3"
            >
              {s.code} · {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-[8px] lg:gap-[10px] w-full">
        <p className="text-[13px] lg:text-[20px] text-gray6 text-left">E-9 (비전문취업)</p>
        <button
          onClick={() => onPick("E-9", null)}
          className="border border-gray3 rounded-[8px] lg:rounded-[10px] py-[10px] lg:py-[12px] px-[14px] lg:px-[18px] text-[12px] lg:text-[18px] text-black hover:border-green3 hover:text-green3 w-fit"
        >
          E-9 비자
        </button>
      </div>
    </div>
  );
}

export default function StayChat() {
  const [visaKey, setVisaKey] = useState(null);
  const [subtype, setSubtype] = useState(null);
  const [answers, setAnswers] = useState({});
  const [transcript, setTranscript] = useState([]);
  const [currentNode, setCurrentNode] = useState(null);
  const [history, setHistory] = useState([]);
  const scrollRef = useRef(null);

  const visa = visaKey ? visas[visaKey] : null;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [transcript, currentNode]);

  const ctx = {
    visa_subtype: subtype || visaKey,
    registered_address: `${REGISTERED_ADDRESS.sido} ${REGISTERED_ADDRESS.sigungu}`,
    selected_sido: answers.selected_sido,
    fallback_reason: answers.fallback_reason,
  };

  const resolveNode = (flow, id, currentAnswers) => {
    let node = getNode(flow, id);
    let nextAnswers = currentAnswers;
    while (node?.type === "internal") {
      if (node.id === "office_match") {
        const sido = nextAnswers.selected_sido || REGISTERED_ADDRESS.sido;
        const sigungu = nextAnswers.selected_sigungu || REGISTERED_ADDRESS.sigungu;
        const office = matchOffice(sido, sigungu);
        nextAnswers = { ...nextAnswers, matched_office: office };
      }
      node = getNode(flow, node.next);
    }
    return { node, nextAnswers };
  };

  const pushBot = (text) => setTranscript((t) => [...t, { type: "bot", text }]);
  const pushUser = (text) => setTranscript((t) => [...t, { type: "user", text }]);

  const goTo = (nodeId, nextAnswersInput) => {
    setHistory((h) => [...h, { nodeId: currentNode?.id, answers, transcript }]);
    const { node, nextAnswers } = resolveNode(visa.flow, nodeId, nextAnswersInput);
    setAnswers(nextAnswers);
    setCurrentNode(node);
    if (node && node.type !== "question" && node.type !== "summary") {
      pushBot(renderNodeText(node, nextAnswers));
    } else if (node?.type === "question") {
      pushBot(interpolate(node.text, { ...ctx, ...nextAnswers }));
    }
  };

  const renderNodeText = (node, ans) => {
    if (node.type === "document_list") return node.text;
    if (node.type === "fallback") {
      const base = ans.fallback_reason
        ? interpolate(node.text_with_reason, { ...ctx, ...ans })
        : node.text_without_reason;
      return `${base} ${node.common_suffix}`;
    }
    return interpolate(node.text, { ...ctx, ...ans });
  };

  const start = (key, sub) => {
    setVisaKey(key);
    setSubtype(sub);
    const v = visas[key];
    const startAnswers = { visa_subtype: sub || key };
    const { node, nextAnswers } = resolveNode(v.flow, "n_start", startAnswers);
    setAnswers(nextAnswers);
    setCurrentNode(node);
    setTranscript([{ type: "bot", text: interpolate(node.text, { ...ctx, visa_subtype: sub || key }) }]);
    setHistory([]);
  };

  const reset = () => {
    setVisaKey(null);
    setSubtype(null);
    setAnswers({});
    setTranscript([]);
    setCurrentNode(null);
    setHistory([]);
  };

  const goBack = () => {
    const prev = history[history.length - 1];
    if (!prev) return;
    setHistory((h) => h.slice(0, -1));
    setAnswers(prev.answers);
    setTranscript(prev.transcript);
    setCurrentNode(getNode(visa.flow, prev.nodeId));
  };

  const handleChoice = (choice) => {
    pushUser(choice.label);
    const nextAnswers = { ...answers, ...(choice.sets || {}) };
    goTo(choice.next, nextAnswers);
  };

  const handleDropdown = (nodeId, key, value) => {
    pushUser(value);
    const nextAnswers = { ...answers, [key]: value };
    goTo(nodeId, nextAnswers);
  };

  const handleContinue = () => {
    goTo(currentNode.next, answers);
  };

  return (
    <PageLayout title="체류 챗봇">
      <div className="flex flex-col lg:flex-row h-auto lg:h-[689px] lg:items-center lg:justify-center w-full lg:w-[1620px] lg:pl-[40px]">
        <div className="bg-white border-[0.8px] border-gray4 rounded-[18px] lg:rounded-[23px] h-[calc(100dvh-174px)] min-h-[384px] lg:min-h-0 lg:h-[689px] w-full lg:w-[1620px] box-border py-[19px] lg:py-[40px] px-[24px] lg:px-[50px] flex flex-col gap-[16px] lg:gap-[20px]">
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-[6px] lg:gap-[16px] shrink-0">
            <p className="min-w-0 break-words text-[13px] lg:text-[22px] text-black">
              {visaKey ? `${subtype || visaKey} 비자 연장 안내 챗봇` : "체류기간 연장 안내 챗봇"}
            </p>
            {visaKey && (
              <div className="flex items-center gap-[12px] lg:gap-[15px] shrink-0">
                {history.length > 0 && currentNode?.type !== "summary" && (
                  <button onClick={goBack} className="text-[12px] lg:text-[18px] text-gray6 hover:text-black">
                    ◀ 이전으로
                  </button>
                )}
                <button onClick={reset} className="text-[12px] lg:text-[18px] text-gray6 hover:text-black">
                  ↺ 처음부터 다시
                </button>
              </div>
            )}
          </div>

          {!visaKey ? (
            <div className="-mr-[24px] pr-[24px] lg:mr-0 lg:pr-0 flex-1 min-h-0 overflow-y-auto lg:overflow-visible flex items-start lg:items-center justify-center">
              <VisaPicker onPick={start} />
            </div>
          ) : (
            <>
              <div ref={scrollRef} className="thin-scrollbar -mr-[24px] pr-[24px] lg:mr-0 flex-1 min-h-0 overflow-y-auto flex flex-col gap-[13px] lg:gap-[16px] lg:px-[10px]">
                {transcript.map((m, i) =>
                  m.type === "bot" ? <BotBubble key={i}>{m.text}</BotBubble> : <UserBubble key={i}>{m.text}</UserBubble>
                )}

                {currentNode?.type === "document_list" &&
                  filterDocuments(visa.required_documents, currentNode.path, answers.reemployment).map((d) => (
                    <DocumentCard key={d.name} doc={d} />
                  ))}
                {currentNode?.type === "document_list" && currentNode.tip && <BotBubble>{currentNode.tip}</BotBubble>}

                {currentNode?.type === "summary" && (
                  <Summary visa={visa} visaKey={visaKey} subtype={subtype} answers={answers} />
                )}
              </div>

              {currentNode && currentNode.type !== "summary" && (
                <div className="shrink-0 border-t border-gray2 pt-[16px] lg:pt-[20px] flex flex-col gap-[8px] lg:gap-[10px]">
                  {currentNode.type === "question" && currentNode.input_type === "buttons" && (
                    <div className="flex flex-wrap gap-[8px] lg:gap-[10px]">
                      {currentNode.choices.map((c) => (
                        <button
                          key={c.label}
                          onClick={() => handleChoice(c)}
                          className="border border-gray3 rounded-[8px] lg:rounded-[10px] py-[10px] lg:py-[12px] px-[24px] lg:px-[20px] text-[12px] lg:text-[18px] text-black hover:border-green3 hover:text-green3"
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {currentNode.type === "question" && currentNode.input_type === "dropdown" && (
                    <DropdownInput key={currentNode.id} node={currentNode} answers={answers} onSelect={handleDropdown} />
                  )}

                  {(currentNode.type === "notify" ||
                    currentNode.type === "info" ||
                    currentNode.type === "document_list" ||
                    currentNode.type === "fallback") && (
                    <button
                      onClick={handleContinue}
                      className="self-end bg-green3 text-white rounded-[8px] lg:rounded-[10px] py-[10px] lg:py-[12px] px-[19px] lg:px-[24px] text-[12px] lg:text-[18px]"
                    >
                      다음
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </PageLayout>
  );
}

function DropdownInput({ node, answers, onSelect }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const options = node.options_ref === "sido_list" ? sido_list : region_dropdown_index[answers.selected_sido]?.map((r) => r.시군구) || [];
  const key = node.options_ref === "sido_list" ? "selected_sido" : "selected_sigungu";

  const handlePick = (o) => {
    setValue(o);
    setOpen(false);
  };

  return (
    <div className="flex items-center gap-[8px] lg:gap-[10px]">
      <div className="relative flex-1">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center justify-between border border-gray3 rounded-[8px] lg:rounded-[10px] h-[38px] lg:h-[48px] px-[20px] lg:px-[16px] text-[12px] lg:text-[18px] text-black"
        >
          <span className={`min-w-0 truncate ${value ? "text-black" : "text-gray5"}`}>{value || "선택해주세요"}</span>
          <img src={open ? dropdownUp : dropdownDown} alt="" className="pointer-events-none size-[12px] lg:size-[18px] shrink-0" />
        </button>

        {open && (
          <div className="thin-scrollbar absolute bottom-full left-0 mb-[6px] lg:mb-[8px] w-full max-h-[192px] lg:max-h-[240px] overflow-y-auto bg-white border border-gray3 rounded-[8px] lg:rounded-[10px] shadow-[0px_2px_16px_rgba(0,0,0,0.08)] z-10">
            {options.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => handlePick(o)}
                className="w-full text-left py-[8px] lg:py-[10px] px-[20px] lg:px-[16px] text-[12px] lg:text-[18px] text-black break-words hover:bg-gray1 hover:text-green3"
              >
                {o}
              </button>
            ))}
          </div>
        )}
      </div>
      <button
        disabled={!value}
        onClick={() => value && onSelect(node.next, key, value)}
        className={`shrink-0 rounded-[8px] lg:rounded-[10px] py-[10px] lg:py-[12px] px-[24px] lg:px-[20px] text-[12px] lg:text-[18px] text-white ${value ? "bg-green3" : "bg-gray3"}`}
      >
        확인
      </button>
    </div>
  );
}

function Summary({ visa, visaKey, subtype, answers }) {
  const office = answers.matched_office;

  return (
    <div className="flex flex-col gap-[11px] lg:gap-[14px] mt-[8px] lg:mt-[10px]">
      <BotBubble>정리해드릴게요! 아래 항목을 눌러서 자세히 확인해보세요.</BotBubble>

      {visaKey === "D-2" &&
        (() => {
          const sub = visa.subtype_catalog.find((s) => s.code === subtype);
          const cycleRule = visa.eligibility_rules.find((r) => r.id === sub.group);
          return (
            <>
              <Accordion title={visa.summary_categories.cat_subtype.title} defaultOpen>
                <p>현재 세부유형: {subtype} · {sub.label}</p>
              </Accordion>
              <Accordion title={visa.summary_categories.cat_cycle_and_cap.title}>
                <p>{visa.summary_categories.cat_cycle_and_cap.text}</p>
                {cycleRule?.cycle && <p className="font-medium">{cycleRule.cycle}</p>}
                {cycleRule?.cap_sentence_1 && (
                  <p className="font-medium">
                    {cycleRule.cap_sentence_1} {cycleRule.cap_sentence_2}
                  </p>
                )}
                {cycleRule?.example && <p className="text-gray7">{cycleRule.example}</p>}
                <p className="text-[12px] lg:text-[16px] text-gray6">{visa.summary_categories.cat_cycle_and_cap.hard_cap_note}</p>
              </Accordion>
              <Accordion title={visa.summary_categories.cat_documents.title}>
                {visa.required_documents.map((d) => (
                  <DocumentCard key={d.name} doc={d} />
                ))}
              </Accordion>
              <Accordion title={visa.summary_categories.cat_university_tier.title}>
                <p className="whitespace-pre-wrap">{visa.summary_categories.cat_university_tier.text}</p>
              </Accordion>
              <OfficeAccordion title={visa.summary_categories.cat_office.title} office={office} />
              <ProcessAccordion title={visa.summary_categories.cat_process.title} />
            </>
          );
        })()}

      {visaKey === "E-9" &&
        (() => {
          const path = answers.path === "jobseeker" ? "job_seeker_exception" : "employed_extension";
          const isFallback = answers.path === "unclear" || !!answers.fallback_reason;
          const label = visa.path_labels[answers.path === "jobseeker" ? "job_seeker_exception" : answers.path === "employed" ? "employed_extension" : "unclear_fallback"];
          const showPathBox = !(answers.path === "jobseeker" && !isFallback);
          const docs = isFallback && answers.path === "unclear" ? [] : filterDocuments(visa.required_documents, path, answers.reemployment);
          const ruleInfo = answers.path === "unclear" ? null : visa.eligibility_rules.find((r) => r.id === path);

          return (
            <>
              {showPathBox && (
                <Accordion title={visa.summary_categories.cat_path.title} defaultOpen>
                  <p>
                    현재 경로는 {label.label}{label.copula}.
                    {isFallback && " ⚠ 자격 요건이 확인되지 않아서 안내가 제한적일 수 있어요 — 아래 관할청에 꼭 문의해보세요."}
                  </p>
                  {ruleInfo?.grants && <p className="text-gray7 break-words">{ruleInfo.grants}</p>}
                  {ruleInfo?.example && <p className="text-gray7 break-words">{ruleInfo.example}</p>}
                </Accordion>
              )}
              {docs.length > 0 && (
                <Accordion title={visa.summary_categories.cat_documents.title}>
                  {docs.map((d) => (
                    <DocumentCard key={d.name} doc={d} />
                  ))}
                </Accordion>
              )}
              <OfficeAccordion title={visa.summary_categories.cat_office.title} office={office} />
              <ProcessAccordion title={visa.summary_categories.cat_process.title} />
            </>
          );
        })()}
    </div>
  );
}

function OfficeAccordion({ title, office }) {
  return (
    <Accordion title={title}>
      {office ? (
        <>
          <p className="font-medium break-words">{office.기관명}</p>
          <p className="text-gray7 break-words">{office.주소}</p>
          <p className="text-gray7 break-words">{office.전화}</p>
        </>
      ) : (
        <p className="break-words">
          관할청을 찾지 못했어요. 하이코리아 대표번호 {shared.help_line.phone}({shared.help_line.desc})로 문의해주세요.
        </p>
      )}
    </Accordion>
  );
}

function ProcessAccordion({ title }) {
  return (
    <Accordion title={title}>
      {shared.process_overview.steps.map((s) => (
        <p key={s} className="break-words">{s}</p>
      ))}
      <p className="text-[12px] lg:text-[16px] text-gray6 whitespace-pre-wrap break-words">{shared.online_application.caveat}</p>
      <p className="text-[12px] lg:text-[16px] text-[#b91f1f] break-words">{shared.process_overview.penalty_note}</p>
    </Accordion>
  );
}
