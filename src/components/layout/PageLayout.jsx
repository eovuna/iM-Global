import Header from "./Header";

export default function PageLayout({ title, titleClassName = "", children }) {
  return (
    <div className="min-h-screen lg:min-h-[1080px] bg-white">
      <Header />
      <div className="w-full px-[20px] pt-[16px] pb-[32px] lg:w-[1660px] lg:px-0 lg:mx-auto lg:pt-[40px] lg:pb-[60px]">
        {title && <h1 className={`text-[21px] lg:text-[40px] text-black mb-[16px] lg:mb-[40px] ${titleClassName}`}>{title}</h1>}
        {children}
      </div>
    </div>
  );
}
