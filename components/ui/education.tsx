import Image from "next/image";

interface EducationProps {
  logo: string;
  institute: string;
  degree: string;
  location: string;
  from: string;
  to: string;
}

export default function Education({
  logo,
  institute,
  degree,
  location,
  from,
  to,
}: EducationProps) {
  return (
    <div className="flex gap-4 md:gap-5">
      <Image
        src={logo}
        className="size-11 shrink-0 rounded-md border border-neutral-300 bg-white dark:border-neutral-200/20"
        alt={`${institute} logo`}
        height={60}
        width={60}
      />
      <div className="flex flex-1 flex-col justify-between text-sm text-(--color-secondary) sm:flex-row">
        <div>
          <h3 className="text-[15px] font-semibold tracking-tight text-(--color-primary)">
            {institute}
          </h3>
          <p>{degree}</p>
        </div>
        <div className="sm:text-right">
          <p>
            {from} - {to}
          </p>
          <p>{location}</p>
        </div>
      </div>
    </div>
  );
}
