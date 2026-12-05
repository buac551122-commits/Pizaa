import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Facebook, Instagram, MapPin, Phone } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/restaurant';
import { WhatsAppIcon } from './WhatsAppIcon';
import { LUXURY_EASE, StaggerContainer, StaggerItem } from './MotionPrimitives';

export function Footer() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleUnlinkedSocial = (platform: 'Facebook' | 'Instagram') => {
    setSocialNotice(
      `Official ${platform} profile link is not yet connected. Please order or message us directly on WhatsApp.`
    );
  };

  return (
    <footer className="border-t border-white/10 bg-[#151515]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <StaggerContainer
          staggerDelay={0.07}
          className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4"
        >
          <StaggerItem className="lg:col-span-1">
            <Link
              to="/"
              className="font-display text-2xl font-extrabold tracking-wide text-[#F5C400]"
            >
              PIZZA <span className="text-white">VIBES</span>
            </Link>
            <p className="mt-1.5 text-xs font-semibold tracking-[0.22em] text-[#C8C8C8]">
              {BRAND.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#C8C8C8]">
              Freshly prepared pizzas, juicy burgers, crispy fries, wraps, and wings crafted for flavor lovers in Johar Town, Lahore.
            </p>
          </StaggerItem>

          <StaggerItem>
            <h2 className="font-display text-sm font-semibold tracking-wider text-[#F5C400]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="inline-block text-[#C8C8C8] transition-all duration-200 hover:translate-x-1 hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-block text-[#C8C8C8] transition-all duration-200 hover:translate-x-1 hover:text-white"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="inline-block text-[#C8C8C8] transition-all duration-200 hover:translate-x-1 hover:text-white"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-block text-[#C8C8C8] transition-all duration-200 hover:translate-x-1 hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h2 className="font-display text-sm font-semibold tracking-wider text-[#F5C400]">
              Contact Information
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#C8C8C8]">
              {BRAND.phones.map((phone) => (
                <li key={phone.display}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2.5 tabular-nums transition-colors hover:text-[#F5C400]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#F5C400]" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={BRAND.landline.href}
                  className="inline-flex items-center gap-2.5 tabular-nums transition-colors hover:text-[#F5C400]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F5C400]" aria-hidden="true" />
                  <span>{BRAND.landline.display}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ED202B]" aria-hidden="true" />
                <span>{BRAND.address}</span>
              </li>
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h2 className="font-display text-sm font-semibold tracking-wider text-[#F5C400]">
              Connect &amp; Order
            </h2>
            <div className="mt-4 flex items-center gap-3">
              <motion.a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Pizza Vibes"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.16, ease: LUXURY_EASE }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#25D366] text-white transition-colors hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C400]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.16, ease: LUXURY_EASE }}
                onClick={() => handleUnlinkedSocial('Facebook')}
                aria-label="Facebook (profile URL not yet linked)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#080817] text-[#C8C8C8] transition-colors hover:border-[#F5C400]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C400]"
              >
                <Facebook className="h-5 w-5" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.16, ease: LUXURY_EASE }}
                onClick={() => handleUnlinkedSocial('Instagram')}
                aria-label="Instagram (profile URL not yet linked)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#080817] text-[#C8C8C8] transition-colors hover:border-[#F5C400]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C400]"
              >
                <Instagram className="h-5 w-5" />
              </motion.button>
            </div>

            <AnimatePresence>
              {socialNotice && (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="mt-3 rounded-lg border border-white/10 bg-[#080817] p-3 text-xs leading-relaxed text-[#C8C8C8]"
                >
                  {socialNotice}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: LUXURY_EASE }}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#ED202B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d11923]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </motion.a>
          </StaggerItem>
        </StaggerContainer>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#C8C8C8] sm:flex-row sm:items-center">
          <p>© 2026 Pizza Vibes. All Rights Reserved.</p>
          <p>Johar Town, Lahore, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
