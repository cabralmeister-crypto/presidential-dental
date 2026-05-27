import { Phone, MapPin } from "lucide-react";
import { Facebook, Instagram } from "./BrandIcons";
import { practice } from "../data";

export default function Footer() {
  return (
    <footer className="bg-brand-950 py-12 text-brand-100">
      <div className="mx-auto grid max-w-7xl gap-8 container-px md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-600 text-white">
            {practice.name}
          </p>
          <p className="mt-2 text-sm text-brand-200">{practice.dentist}</p>
          <p className="mt-4 max-w-xs text-sm text-brand-300">
            Comfortable, modern dental care for the West Loop and all of Chicago.
          </p>
        </div>

        <div className="text-sm">
          <p className="font-semibold text-white">Contact</p>
          <a
            href={practice.phoneHref}
            className="mt-3 flex items-center gap-2 hover:text-white"
          >
            <Phone className="h-4 w-4" /> {practice.phone}
          </a>
          <a
            href={practice.mapsHref}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-start gap-2 hover:text-white"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            {practice.address.street}, {practice.address.city},{" "}
            {practice.address.state} {practice.address.zip}
          </a>
        </div>

        <div className="text-sm">
          <p className="font-semibold text-white">Follow us</p>
          <div className="mt-3 flex gap-3">
            <a
              href={practice.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-brand-300 container-px">
        © {new Date().getFullYear()} {practice.name}. All rights reserved. ·
        New patients welcome.
      </div>
    </footer>
  );
}
