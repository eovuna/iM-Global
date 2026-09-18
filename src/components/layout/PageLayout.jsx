import Header from "./Header";

export default function PageLayout({ title, titleClassName = "", children }) {
  return (
    <div className="min-h-[1080px] bg-white">
      <Header />
      <div className="w-[1660px] mx-auto pt-[40px] pb-[60px]">
        {title && <h1 className={`text-[40px] text-black mb-[40px] ${titleClassName}`}>{title}</h1>}
        {children}
      </div>
    </div>
  );
}
