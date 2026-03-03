"use client";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

const Logo = ({
  className,
  iconOnly = true,
}: {
  className?: string;
  iconOnly?: boolean;
}) => {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <Image
        data-theme="dark"
        src="/logo.svg"
        alt="OnlyDev"
        width={100}
        height={100}
        className="dark:invert"
      />
      {!iconOnly && (
        <span
          className={cn(
            "text-lg font-bold",
            "text-black dark:text-white",
          )}
        >
          OnlyDev
        </span>
      )}
    </Link>
  );
};

export default Logo;
