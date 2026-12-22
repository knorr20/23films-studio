import { trustedClients } from "@/data/site";
import { ScrollReveal } from "@/components/ScrollReveal";

export function TrustedClients() {
  return (
    <section className="border-t border-border px-6 pb-20 pt-[61px] md:px-12 md:pb-[120px] md:pt-[93px]">
      <div className="max-content">
        <ScrollReveal>
          <p className="text-caption mb-10">Selected clients</p>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-3 xl:grid-cols-6">
            {trustedClients.map((client) => (
              <li
                key={client}
                className="font-display text-sm text-display text-text-subtle transition-colors duration-300 hover:text-text md:text-base"
              >
                {client}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
