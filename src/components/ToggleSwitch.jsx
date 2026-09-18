import switchOn from "../assets/icon/switch_on.png";
import switchOff from "../assets/icon/switch_off.png";

export default function ToggleSwitch({ on, onClick, className = "w-[60px] h-[34px]" }) {
  return (
    <div className={`cursor-pointer flex items-center justify-center shrink-0 ${className}`} onClick={onClick}>
      <img src={on ? switchOn : switchOff} alt={on ? "on" : "off"} className="w-full h-auto" />
    </div>
  );
}
