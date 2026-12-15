import Image from "next/image";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span className={`relative block overflow-hidden rounded-md bg-card ${className}`}>
      <Image
        src="/images/logo.png"
        alt=""
        fill
        sizes="96px"
        className="origin-[50%_40%] scale-[2.6] object-cover"
      />
    </span>
  );
}
