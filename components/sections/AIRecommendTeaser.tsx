import { Bot, Check } from "lucide-react";

export default function AIRecommendTeaser() {
  return (
    <section className="bg-cream py-12 sm:py-16">
      <div className="section-shell grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase text-berry">AI recommendations</p>
          <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
            A smarter way to choose food.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-ink/70">
            The local build includes a ready section for adding questionnaire-based suggestions later.
          </p>
        </div>
        <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 border-b border-ink/10 pb-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-ink text-white">
              <Bot size={21} />
            </span>
            <div>
              <h3 className="font-bold text-ink">Sample match</h3>
              <p className="text-sm text-ink/60">Morning energy plus digestion support</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3">
            {["Millet breakfast mix", "Herbal digestive tea", "Roasted makhana snack"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-md bg-cream p-3 text-sm font-semibold text-ink">
                <Check size={17} className="text-leaf" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
