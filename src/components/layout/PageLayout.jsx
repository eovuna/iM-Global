import Header from "./Header";

export default function PageLayout({ title, titleClassName = "", children }) {
  return (
    <div className="min-h-screen lg:min-h-[1080px] bg-white">
      <Header />
      <div className="w-full px-[16px] pt-[20px] pb-[40px] lg:w-[1660px] lg:px-0 lg:mx-auto lg:pt-[40px] lg:pb-[60px]">
        {title && <h1 className={`text-[26px] lg:text-[40px] text-black mb-[20px] lg:mb-[40px] ${titleClassName}`}>{title}</h1>}
        {children}
      </div>
    </div>
  );
}
