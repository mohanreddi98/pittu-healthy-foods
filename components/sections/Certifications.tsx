import { BadgeCheck, Leaf, ShieldCheck, Wheat } from "lucide-react";
import { certifications } from "@/lib/data";

const icons = [Leaf, ShieldCheck, BadgeCheck, Wheat];

export default function Certifications() {
  return (
    <section className="bg-white py-8">
      <div className="section-shell grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((item, index) => {
          const Icon = icons[index] ?? BadgeCheck;
          return (
            <div key={item.title} className="flex items-start gap-3 rounded-lg border border-ink/10 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-mint text-leaf">
                <Icon size={19} />
              </span>
              <div>
                <h3 className="font-bold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-5 text-ink/60">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
