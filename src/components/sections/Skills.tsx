import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

type SkillGroup = {
  category: string;
  items: string[];
};

const SKILLS: SkillGroup[] = [
  {
    category: "Programming",
    items: [
      "JavaScript", 
      "HTML", 
      "C", 
      "C++", 
      "C#"
    ],
  },
  {
    category: "Control Systems",
    items: [
      "PLC", 
      "SCADA", 
      "Arduino", 
      "CNC", 
      "Raspberry Pi"
    ],
  },
  {
    category: "Tools",
    items: [
      "RoboDK",
      "LabVIEW",
      "VS Code",
      "FluidSIM",
      "Siemens TIA Portal",
      "CX-Programmer",
      "EcoStruxure",
      "Vijeo Designer",
      "Google Collab"
    ],
  },
  {
    category: "Design",
    items: [
      "SolidWorks 3D", 
      "SolidWorks Electrical", 
      "AutoCAD", 
      "Autodesk Fusion",
      "On-Shape"
    ],
  },
  {
    category: "Machining",
    items: [
      "CNC Milling & Lathe",
      "Conventional Milling",
      "Conventional Lathe",
      "Drilling Machine",
      "Grinding Machine",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="border-t border-black/[.08] dark:border-white/[.250]">
        <Container size="narrow" className="font-display py-24">
          <SectionHeading eyebrow="04" title="Skills" />

          <div className="mt-10 space-y-8">
            {SKILLS.map((group, index) => (
            <FadeIn key={group.category} delay={index * 0.1} className="h-full">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-500">
                  {group.category}
                </h3>
                <div className="mt-1 flex flex-wrap gap-1">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-black/[.08] px-4 py-1 text-sm text-zinc-700 transition-colors hover:border-accent hover:text-accent dark:border-white/[.200] dark:text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
            ))}
          </div>
        </Container>
    </section>
  );
}