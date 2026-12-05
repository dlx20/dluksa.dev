import AccentSwitcher from "@/components/AccentSwitcher";
import MiniMap from "@/components/MiniMap";
import ProjectCard from "@/components/ProjectCard";
import Socials from "@/components/Socials";
import StatusCard from "@/components/StatusCard";
import TechBadge from "@/components/TechBadge";
import TerminalSection from "@/components/TerminalSection";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { NowStatus, Skills } from "@/lib/constants";
import { getProjects } from "@/lib/github";

export default async function Home() {
  // A GitHub failure shouldn't take down the rest of the home page.
  const repos = await getProjects().catch((error) => {
    console.error("Failed to load projects:", error);
    return [];
  });

  return (
    <div className="w-full text-fg-base">
      <main className="mx-auto w-full max-w-7xl px-4 pt-8 pb-4 sm:px-6 lg:px-10 lg:pt-12">
        {/* About Section */}
        <TerminalSection id="usr" label="usr" title={["who", "am", "i"]}>
          <p className="text-subheading leading-8 tracking-wide sm:leading-9">
            I have an MSc in Robotics, AI and Autonomous Systems, and I am
            looking for <span className="emphasize"> Next.js</span> full-stack
            or <span className="emphasize">AI/ML</span> roles in London. I train
            models in <span className="emphasize">Python</span> with{" "}
            <span className="emphasize">PyTorch</span> and{" "}
            <span className="emphasize">TensorFlow</span> , and I build web
            applications with <span className="emphasize">TypeScript</span> and{" "}
            <span className="emphasize">Next.js</span> .
          </p>

          <div>
            <Socials />
          </div>
        </TerminalSection>

        {/* Now Status */}
        <TerminalSection id="now" label="now" title={["now", "status"]}>
          <StatusCard />
        </TerminalSection>

        {/* <TerminalSection
          id="lab"
          label="lab"
          title={["lab", "notes"]}
        ></TerminalSection> */}

        <TerminalSection id="exe" label="exe" title={["active", "projects"]}>
          <div className="grid grid-cols-2 gap-2">
            {repos.map((repo) => (
              <ProjectCard key={repo.name} project={repo} />
            ))}
          </div>
        </TerminalSection>

        {/* Core Stack / Skills */}
        <TerminalSection id="sys" label="sys" title={["core", "stack"]}>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
            {Skills.map(({ section, technologies }) => (
              <div key={section} className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="size-1.5 shrink-0 rounded-full bg-accent/60 shadow-accent shadow-[0_0_6px]" />
                  <h3>{section}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((name) => (
                    <TechBadge key={name} name={name} size="md" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TerminalSection>
        {/* 
        <TerminalSection
          id="log"
          label="log"
          title={["how", "i", "work"]}
        ></TerminalSection>
        <TerminalSection
          id="hist"
          label="hist"
          title={["brief", "history"]}
        ></TerminalSection>
        <TerminalSection
          id="ask"
          label="ask"
          title={["common", "questions"]}
        ></TerminalSection>
        <TerminalSection
          id="etc"
          label="etc"
          title={["say", "hello"]}
        ></TerminalSection> */}

        {/* Page settings Themes etc ....  */}
        <TerminalSection id="bin" label="bin" title={["system", "settings"]}>
          <div className="flex flex-col sm:flex-row gap-2 ">
            {/* Minimap */}
            <div className="box flex-1">
              <MiniMap />
            </div>
            {/* Site themes and accents */}
            <div className="flex flex-col sm:flex-row box p-4">
              
              <div className="flex ">
                <ThemeSwitcher className="flex">
                  <div className="">
                    <AccentSwitcher
                      size={`sm`}
                      className={`flex-wrap max-w-40 p-2`}
                    />
                  </div>
                </ThemeSwitcher>
              </div>
            </div>
          </div>
        </TerminalSection>
        {/* <TerminalSection
          id="man"
          label="man"
          title={["site", "manual"]}
        ></TerminalSection> */}
      </main>
    </div>
  );
}
