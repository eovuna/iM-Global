import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { menus } from "../../data/menus";

const SECTIONS = [
  { key: "finance", title: "금융" },
  { key: "stay", title: "체류 관리" },
];

const PRESS_MS = 200;

const ITEM =
  "relative block w-fit py-[8px] text-[14px] whitespace-nowrap transition duration-200 active:text-green3 active:translate-x-[4px] after:content-[''] after:absolute after:bottom-[4px] after:left-0 after:h-[2px] after:bg-green3 after:transition-[width] after:duration-200 active:after:w-full";

export default function MobileMenu({ onClose }) {
  const navigate = useNavigate();
  const [pressed, setPressed] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handlePress = (e, menu) => {
    setPressed(menu.title);
    clearTimeout(timerRef.current);
    if (menu.external) {
      timerRef.current = setTimeout(() => setPressed(null), PRESS_MS);
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    timerRef.current = setTimeout(() => {
      navigate(menu.to);
      onClose();
    }, PRESS_MS);
  };

  return (
    <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose}>
      <style>{`
        @keyframes menuIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
      <nav
        aria-label="전체 메뉴"
        onClick={(e) => e.stopPropagation()}
        className="absolute top-0 right-0 h-full w-[256px] bg-white overflow-y-auto py-[20px] pl-[24px] pr-[13px] text-black animate-[menuIn_0.2s_ease-out]"
      >
        <div className="flex justify-end">
          <button type="button" aria-label="메뉴 닫기" onClick={onClose} className="size-[35px] text-[22px]">
            ×
          </button>
        </div>
        {SECTIONS.map((section) => (
          <section key={section.key} className="mb-[26px] pr-[24px]">
            <h2 className="text-[18px] font-medium mb-[10px]">{section.title}</h2>
            {menus[section.key].map((menu) => (
              <div key={menu.title} className="mb-[4px]">
                <a
                  href={menu.external ? menu.url : menu.to}
                  target={menu.external ? "_blank" : undefined}
                  rel={menu.external ? "noopener noreferrer" : undefined}
                  onClick={(e) => handlePress(e, menu)}
                  className={`${ITEM} ${
                    pressed === menu.title ? "text-green3 translate-x-[4px] after:w-full" : "after:w-0"
                  }`}
                >
                  {menu.title}
                </a>
                {section.key === "finance" &&
                  menu.links?.map((link) => (
                    <span key={link.label} className="block py-[4px] pl-[10px] text-[12px] text-gray7 whitespace-nowrap cursor-default">
                      {link.label}
                    </span>
                  ))}
              </div>
            ))}
          </section>
        ))}
      </nav>
    </div>
  );
}
