import Image from "next/image";

export function LogoMark({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/favicon.svg"
      alt=""
      aria-hidden
      width={size}
      height={size}
      priority
      className={className}
    />
  );
}
