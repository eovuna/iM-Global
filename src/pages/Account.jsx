import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import { accountTransactions, accountTypeOrder, myAccounts, accountHistoryPeriods } from "../data/mockData";

function formatWon(n) {
  return `${n.toLocaleString()} 원`;
}

function parseTxTime(time) {
  return new Date(time.replace(/\./g, "-"));
}

function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export default function Account() {
  const navigate = useNavigate();
  const [selectedAccount, setSelectedAccount] = useState(myAccounts[0].id);
  const [period, setPeriod] = useState("기간설정");
  const [startDate, setStartDate] = useState("2026-09-01");
  const [endDate, setEndDate] = useState("2026-09-11");

  const activeAccount = myAccounts.find((a) => a.id === selectedAccount);
  // 외화 계좌는 환율 변환 전이라 원화 합산에서는 제외 (원화 계좌끼리만 합산)
  const totalAssets = myAccounts.filter((a) => a.currency === "원").reduce((sum, a) => sum + a.amount, 0);
  const heldAccountTypes = accountTypeOrder.filter((type) => myAccounts.some((a) => a.type === type));

  const accountsScrollable = myAccounts.length > 2;

  const visibleTransactions = selectedAccount !== "savings" ? [] : accountTransactions.filter((t) => {
    const txDate = parseTxTime(t.time);
    const now = new Date();

    if (period === "오늘") {
      return startOfDay(txDate).getTime() === startOfDay(now).getTime();
    }
    if (period === "1주") {
      const weekAgo = new Date(now);
      weekAgo.setDate(weekAgo.getDate() - 7);
      return txDate >= weekAgo && txDate <= now;
    }
    if (period === "1개월") {
      const monthAgo = new Date(now);
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      return txDate >= monthAgo && txDate <= now;
    }
    // 기간설정
    const start = startOfDay(new Date(startDate));
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    return txDate >= start && txDate <= end;
  });

  const transactionsScrollable = visibleTransactions.length > 3;

  return (
    <PageLayout title="계좌">
      <div className="flex gap-[70px] items-start w-[1620px] h-[689px] pl-[40px]">
        <div className="h-[689px] flex flex-col justify-between w-[620px] shrink-0">
          <div className="bg-white border-[0.8px] border-gray4 rounded-[23px] box-border py-[28px] px-[50px] flex flex-col">
            <p className="text-[26px] text-black mb-[25px]">전체 자산</p>
            <p className="text-[38px] font-semibold text-black text-center mb-[35px]">{formatWon(totalAssets)}</p>
            <div className="flex gap-[20px]">
              {heldAccountTypes.map((t) => (
                <span
                  key={t}
                  className="w-[100px] h-[40px] border border-[#d9d9d9] rounded-full flex items-center justify-center text-[18px]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div
            className={`bg-white border-[0.8px] border-gray4 rounded-[23px] box-border py-[40px] pl-[50px] flex flex-col justify-center gap-[40px] ${
              accountsScrollable ? "pr-[5px]" : "pr-[50px]"
            }`}
          >
            <p className="text-[26px] text-black">내 계좌</p>
            <div className="thin-scrollbar flex flex-col gap-[20px] max-h-[230px] overflow-y-auto">
              {myAccounts.map((a) => (
                <div
                  key={a.id}
                  className={`flex items-center justify-between shrink-0 rounded-[20px] px-[22px] py-[16px] transition ${
                    a.id === selectedAccount ? "bg-gray1" : ""
                  }`}
                >
                  <button onClick={() => setSelectedAccount(a.id)} className="text-left">
                    <p className="text-[22px] text-black whitespace-nowrap">{a.name}</p>
                    <p className="text-[18px] text-[#838383] whitespace-nowrap">{a.no}</p>
                  </button>
                  <div className="flex items-center gap-[20px]">
                    <span className="text-[22px] font-normal whitespace-nowrap">{a.balance}</span>
                    <button
                      onClick={() => navigate("/transfer", { state: { fromAccount: a } })}
                      className="rounded-[7px] w-[77px] h-[40px] text-[20px] bg-gray2 text-black transition hover:bg-[#00a08a] hover:text-white shrink-0"
                    >
                      이체
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`bg-white border-[0.8px] border-gray4 rounded-[23px] h-[689px] w-[930px] shrink-0 box-border pl-[50px] py-[40px] flex flex-col gap-[50px] ${
            transactionsScrollable ? "pr-[5px]" : "pr-[50px]"
          }`}
        >
          <div className="flex items-center justify-between gap-[20px] text-[26px] text-black">
            <span>{activeAccount.name}</span>
            <span className="text-[30px] font-semibold">{activeAccount.balance}</span>
          </div>

          <div className="flex flex-col gap-[30px]">
            <div className="flex items-center gap-[15px]">
              <div className="flex items-center gap-[10px]">
                {accountHistoryPeriods.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPeriod(p)}
                    className={`${p === "기간설정" ? "w-[110px]" : "w-[90px]"} h-[41px] flex items-center justify-center rounded-[23px] text-[19px] border ${
                      period === p ? "bg-[#00c4a6] text-white border-[#00c4a6]" : "border-gray3 text-black"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              {period === "기간설정" && (
                <div className="flex items-center gap-[10px] text-[18px] text-black">
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="border border-gray3 rounded-[10px] h-[41px] w-[150px] px-[18px] text-[18px]"
                  />
                  <span className="text-[16px]">-</span>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="border border-gray3 rounded-[10px] h-[41px] w-[150px] px-[18px] text-[18px]"
                  />
                </div>
              )}
            </div>

            <div className="thin-scrollbar flex flex-col px-[20px] max-h-[390px] overflow-y-auto">
              {visibleTransactions.length === 0 ? (
                <p className="text-[20px] text-gray5 py-[15px]">해당 기간의 거래내역이 없어요</p>
              ) : (
                visibleTransactions.map((t) => (
                  <div key={t.time} className="border-b border-gray2 flex flex-col gap-[3px] py-[10px] shrink-0">
                    <span className="text-[20px] text-gray5">{t.time}</span>
                    <div className="flex items-start justify-between gap-[5px] text-[26px] text-black">
                      <span className="shrink-0">{t.name}</span>
                      <span className={`shrink-0 font-semibold ${t.amount > 0 ? "text-[#00a08a]" : "text-black"}`}>
                        {t.amount > 0 ? "+" : "-"} {Math.abs(t.amount).toLocaleString()} 원
                      </span>
                    </div>
                    <span className="text-[22px] text-gray7 text-right">{t.balance.toLocaleString()} 원</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
