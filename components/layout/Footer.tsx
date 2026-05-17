import Link from "next/link";
import { Instagram, Leaf, Mail, MapPin, Phone, Youtube, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest-DEFAULT text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="w-9 h-9 bg-gold-DEFAULT rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Leaf size={18} className="text-white" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-white leading-tight block">Pittu&apos;s</span>
                <span className="text-[10px] text-gold-DEFAULT font-medium tracking-widest uppercase leading-tight block -mt-0.5">Healthy Foods</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Premium organic foods, functional snacks, and curated wellness packs for Indian families. Pure food. Honest living.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" className="w-8 h-8 bg-white/10 hover:bg-gold-DEFAULT rounded-full flex items-center justify-center transition-colors">
                <Instagram size={14} />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 hover:bg-gold-DEFAULT rounded-full flex items-center justify-center transition-colors">
                <Youtube size={14} />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 hover:bg-gold-DEFAULT rounded-full flex items-center justify-center transition-colors">
                <Facebook size={14} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-gold-DEFAULT mb-4">Shop</h3>
            <ul className="space-y-2.5 text-sm text-white/60">
              {[
                { label: "All Products", href: "/shop" },
                { label: "Superfoods", href: "/shop?category=superfoods" },
                { label: "Millets", href: "/shop?category=millets" },
                { label: "Seeds & Nuts", href: "/shop?category=seeds" },
                { label: "Herbal Powders", href: "/shop?category=herbal" },
                { label: "Wellness Packs", href: "/wellness-packs" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-gold-DEFAULT transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-gold-DEFAULT mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm text-white/60">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Blog", href: "/blog" },
                { label: "Health Goals", href: "/#goals" },
                { label: "AI Recommendations", href: "/ai-recommend" },
                { label: "Build Your Pack", href: "/build-pack" },
                { label: "Contact Us", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-gold-DEFAULT transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-gold-DEFAULT mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <Phone size={14} className="mt-0.5 flex-shrink-0 text-gold-DEFAULT" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={14} className="mt-0.5 flex-shrink-0 text-gold-DEFAULT" />
                <span>hello@pittushealthyfoods.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0 text-gold-DEFAULT" />
                <span>Hyderabad, Telangana, India</span>
              </li>
              <li className="flex items-start gap-2">
                <Instagram size={14} className="mt-0.5 flex-shrink-0 text-gold-DEFAULT" />
                <span>@pittushealthyfoods</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© 2026 Pittu&apos;s Healthy Foods. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/shipping" className="hover:text-white transition-colors">Shipping Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
