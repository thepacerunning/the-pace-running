import Image from "next/image";

type ThePaceCircularMarkProps = {
  sizeClassName?: string;
};

const circularText = "THE PACE RUNNING CLUB • THE PACE RUNNING CLUB • ";

export function ThePaceCircularMark({
  sizeClassName = "h-[10.5rem] w-[10.5rem] sm:h-[12rem] sm:w-[12rem] lg:h-[15rem] lg:w-[15rem]",
}: ThePaceCircularMarkProps) {
  return (
    <div
      role="img"
      aria-label="Símbolo da The Pace Running Club"
      className={`relative shrink-0 ${sizeClassName}`}
    >
      <svg
        viewBox="0 0 240 240"
        aria-hidden="true"
        className="faq-rotate absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <path
            id="the-pace-circular-path"
            d="M 120,120 m -86,0 a 86,86 0 1,1 172,0 a 86,86 0 1,1 -172,0"
          />
        </defs>

        <text
          className="font-heading fill-white/78 text-[12px] tracking-[7px]"
          style={{ textTransform: "uppercase" }}
        >
          <textPath href="#the-pace-circular-path" startOffset="0%">
            {circularText.repeat(2)}
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-[23%] rounded-full border border-[rgba(172,251,1,0.28)] bg-[#040404] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
        <div className="absolute inset-[16%] overflow-hidden rounded-full border border-white/8 bg-black">
          <Image
            src="/the-pace-mark.png"
            alt=""
            fill
            sizes="(max-width: 640px) 120px, 160px"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
