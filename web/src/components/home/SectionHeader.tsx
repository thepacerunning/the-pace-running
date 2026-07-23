import { Reveal } from "@/components/home/Reveal";

type SectionHeaderProps = {
  badge: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeader({
  badge,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const alignment =
    align === "center"
      ? "mx-auto max-w-2xl text-center items-center"
      : "max-w-2xl text-left items-start";

  return (
    <Reveal className={`flex flex-col gap-4 ${alignment}`}>
      <span className="font-heading inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--pace-neon)]">
        {badge}
      </span>
      <h2 className="font-heading text-3xl uppercase tracking-[0.06em] text-white sm:text-4xl lg:text-[3.2rem]">
        {title}
      </h2>
      <p className="font-body text-sm leading-7 text-white/68 sm:text-base">{description}</p>
    </Reveal>
  );
}
