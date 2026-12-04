import { Link } from "react-router-dom";
import { menus } from "../../data/menus";

const SECTIONS = [
  { key: "finance", title: "금융" },
  { key: "stay", title: "체류 관리" },
];

export default function MobileMenu({ onClose }) {
  return (
    <nav aria-label="전체 메뉴" className="fixed inset-0 z-40 bg-white overflow-y-auto px-[16px] py-[20px] text-black">
      <div className="flex justify-end">
        <button type="button" aria-label="메뉴 닫기" onClick={onClose} className="size-[44px] text-[28px]">
          ×
        </button>
      </div>
      {SECTIONS.map((section) => (
        <section key={section.key} className="mb-[32px]">
          <h2 className="text-[22px] font-medium mb-[12px]">{section.title}</h2>
          {menus[section.key].map((menu) => (
            <div key={menu.title} className="border-b border-gray2 py-[8px]">
              {menu.external ? (
                <a
                  href={menu.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-[10px] text-[18px]"
                >
                  {menu.title}
                </a>
              ) : (
                <Link to={menu.to} onClick={onClose} className="block py-[10px] text-[18px]">
                  {menu.title}
                </Link>
              )}
              {menu.links?.map((link) => (
                <Link key={link.label} to={link.to} onClick={onClose} className="block py-[10px] pl-[12px] text-[16px] text-gray7">
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </section>
      ))}
    </nav>
  );
}
