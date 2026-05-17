import Link from "next/link";
import { Instagram, Leaf, Mail, MapPin, Phone } from "lucide-react";
import { brand } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-white">
      <div className="section-shell grid gap-8 py-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-2 font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-saffron text-ink">
              <Leaf size={19} />
            </span>
            Pittu's Healthy Foods
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/70">
            Premium organic foods, functional snacks, and curated wellness packs for Indian families.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Explore</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/70">
            <Link href="/shop">Shop products</Link>
            <Link href="/#packs">Wellness packs</Link>
            <Link href="/#goals">Health goals</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Contact</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <Phone size={15} /> {brand.phoneDisplay}
            </span>
            <span className="flex items-center gap-2">
              <Mail size={15} /> {brand.email}
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={15} /> {brand.location}
            </span>
            <span className="flex items-center gap-2">
              <Instagram size={15} /> {brand.instagram}
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        Pittu's Healthy Foods. Built for Vercel deployment.
      </div>
    </footer>
  );
}
