import Image from "next/image";
import Link from "next/link";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="InvestoXpert home" className={className}>
      <Image src="/images/logo.svg" alt="InvestoXpert - Redefining Realty" width={143} height={60} />
    </Link>
  );
}
