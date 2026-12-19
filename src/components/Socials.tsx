import { SocialLinks } from "@/lib/constants";
import Link from "next/link";

type props = {
  className?: string;
};

const Socials = ({ className }: props) => {
  return (
    <div className="flex gap-1">
      {SocialLinks.map(({ title, url, icon: Icon }) => (
        <a
          target="_blank"
          rel="noopener noreferrer"
          aria-label={title}
          key={title}
          href={url}
          className={`${className ?? ""} `}
        >
          <Icon size={20} className="text-fg-muted" aria-hidden />
        </a>
      ))}
    </div>
  );
};

export default Socials;
