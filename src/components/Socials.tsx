import { SocialLinks } from "@/lib/constants";
import clsx from "clsx";

type props = {
  className?: string;
};

const Socials = ({ className }: props) => {
  return (
    <div className={clsx("flex gap-3", className)}>
      {SocialLinks.map(({ title, url, icon: Icon }) => (
        <a
          target="_blank"
          rel="noopener noreferrer"
          aria-label={title}
          key={title}
          href={url}
        >
          <Icon size={20} className="text-fg-muted hover:text-accent" aria-hidden />
        </a>
      ))}
    </div>
  );
};

export default Socials;
