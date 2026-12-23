import ContactForm from "@/components/ContactForm";
import PageSection from "@/components/PageSection";
import Socials from "@/components/Socials";
import { FiArrowRight } from "react-icons/fi";

const page = () => {
  return (
    <main className="w-full bg-surface-base flex flex-1">
      {/* left side of the screen */}
      <PageSection className="flex-1 bg-surface-elevated" className2="flex flex-col h-full p-20 justify-between">
        {/* content */}
        <div className="flex flex-col gap-10 justify-left">
          <div className="group inline-flex items-center w-fit gap-2 border border-accent/40 bg-surface-base px-3.5 py-1.5 text-ui text-accent">
            <span className="size-1.5 shrink-0 rounded-full bg-success" />
            Open to roles
            <FiArrowRight aria-hidden />
          </div>
          <h2 className="text-heading font-bold leading-none">
            Let's Build <br /> something{" "}
            <span className="text-accent">good.</span>
          </h2>
          <p className="text-xl">
            Looking for Next.js full-stack or  AI/ML roles in London.
            Freelance  work welcome too.
          </p>

        </div>
        <div className="flex flex-col gap-2">
          <p>avg. reply time: <span className="text-accent">&lt; 24h</span> </p>
        </div>
      </PageSection>

      {/* right side of the screen */}
      <PageSection
        className="flex flex-2 bg-surface-base"
        className2="flex flex-col justify-evenly items-center"
      >
        <h2 className="text-2xl"><span className="text-accent">$</span> send a message</h2>
        <ContactForm className=""></ContactForm>
      </PageSection>
    </main>
  );
};

export default page;
