import Image from "next/image";
import { site } from "@/content/site";

export function Logo() {
  return (
    <span className="brand">
      <Image
        src={site.logo}
        width={33}
        height={42}
        alt={site.studioName}
        style={{ filter: "brightness(0) invert(1)" }}
      />
    </span>
  );
}
