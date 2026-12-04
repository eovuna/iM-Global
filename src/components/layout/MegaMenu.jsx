import { Link } from "react-router-dom";
import { menus } from "../../data/menus";

const UNDERLINE =
  "relative after:content-[''] after:absolute after:-bottom-[4px] after:left-0 after:h-[2px] after:w-0 after:bg-black after:transition-[width] after:duration-300 hover:after:w-full";

export default function MegaMenu({ openMenu, onClose }) {
  if (!openMenu) return null;
  const columns = menus[openMenu];

  return (
    <div className="hidden lg:block absolute top-full left-0 w-full border-t border-[#f1f1f1] z-20">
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
