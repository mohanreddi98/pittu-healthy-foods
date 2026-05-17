import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="bg-cream py-12 sm:py-16">
      <div className="section-shell">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase text-berry">Customers</p>
          <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
            Built around repeat orders.
          </h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-lg border border-ink/10 bg-white p-5">
              <Quote size={26} className="text-saffron" />
              <p className="mt-4 text-base leading-7 text-ink/75">{item.quote}</p>
              <div className="mt-5 border-t border-ink/10 pt-4">
                <h3 className="font-bold text-ink">{item.name}</h3>
                <p className="text-sm text-ink/55">{item.city}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
