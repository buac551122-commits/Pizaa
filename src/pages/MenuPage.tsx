import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import {
  BRAND,
  BURGERS,
  CRISP_CORNER,
  EXTRA_PIZZA_TOPPINGS,
  FRIES,
  IMAGES,
  MENU_CATEGORIES,
  PIZZAS,
  PIZZA_SIZES,
  SAUCES,
  StandardMenuItem,
  WRAPS,
  getWhatsAppUrl,
} from '../data/restaurant';
import { FoodImage } from '../components/FoodImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  LUXURY_EASE,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

interface CategorySectionProps {
  id: string;
  label: string;
  items: StandardMenuItem[];
  image?: string;
  imageAlt?: string;
}

function StandardCategorySection({
  id,
  label,
  items,
  image,
  imageAlt,
}: CategorySectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-36 border-t border-white/10 pt-16"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <Reveal direction="right" className={image ? 'lg:col-span-5' : 'lg:col-span-4'}>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#ED202B]">
            Official Menu
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F5C400]">
            {label}
          </h2>
          {image && imageAlt && (
            <div className="group mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#151515]">
              <FoodImage src={image} alt={imageAlt} aspectClassName="aspect-[4/3]" />
            </div>
          )}
        </Reveal>

        <div className={image ? 'lg:col-span-7' : 'lg:col-span-8'}>
          <StaggerContainer
            staggerDelay={0.05}
            className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-[#151515]"
          >
            {items.map((item) => (
              <StaggerItem key={item.id} yOffset={10}>
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.16, ease: LUXURY_EASE }}
                  className="flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-white/[0.03]"
                >
                  <span className="font-display text-base font-semibold text-white sm:text-lg">
                    {item.name}
                  </span>
                  <span className="font-mono text-base font-semibold text-[#F5C400] tabular-nums whitespace-nowrap shrink-0 sm:text-lg">
                    Rs. {item.price}
                  </span>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>('pizzas');
  const [selectedSizes, setSelectedSizes] = useState<
    Record<string, 'small' | 'medium' | 'large' | 'family'>
  >({});

  useEffect(() => {
    const sections = MENU_CATEGORIES.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveCategory(visible.target.id);
        }
      },
      { rootMargin: '-140px 0px -60% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const jumpToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    const el = document.getElementById(categoryId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Menu Hero Banner */}
      <section className="border-b border-white/10 bg-[#151515]/50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="font-display text-xs font-bold tracking-[0.26em] text-[#ED202B]"
              >
                {BRAND.name} · {BRAND.tagline}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: LUXURY_EASE }}
                className="mt-3 font-display text-4xl font-extrabold text-[#F5C400] sm:text-5xl"
              >
                Our Official Menu
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: LUXURY_EASE }}
                className="mt-4 text-base leading-relaxed text-[#C8C8C8]"
              >
                Every pizza, burger, wrap, crisp bite, fries platter, and dipping sauce prepared fresh in Johar Town, Lahore. All prices in PKR.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-3 shrink-0"
            >
              <motion.a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: LUXURY_EASE }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#ED202B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d11923] whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </motion.a>
              <motion.a
                href={BRAND.phones[0].href}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: LUXURY_EASE }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#080817] px-4 py-2.5 text-sm font-semibold text-white tabular-nums transition-colors hover:border-[#F5C400] hover:text-[#F5C400] whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
                <span>{BRAND.phones[0].display}</span>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sticky Category Navigation */}
      <div className="sticky top-16 z-30 border-b border-white/10 bg-[#080817]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Menu categories"
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => jumpToCategory(category.id)}
                  className={`relative min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C400] ${
                    isActive
                      ? 'text-white'
                      : 'bg-[#151515] text-[#C8C8C8] hover:text-[#F5C400]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-active-category"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-[#ED202B]"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Menu Content */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* A. PIZZAS — Distinct Visual Layout */}
        <section id="pizzas" className="scroll-mt-36">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <Reveal direction="right" className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#ED202B]">
                Category A · Signature Pizzas
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F5C400] sm:text-4xl">
                Pizzas
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#C8C8C8]">
                Select any size to preview pricing or tap Order on WhatsApp. Available in four handcrafted pan sizes.
              </p>

              {/* Size Guide */}
              <StaggerContainer
                staggerDelay={0.05}
                className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {PIZZA_SIZES.map((size) => (
                  <StaggerItem key={size.key}>
                    <div className="rounded-lg border border-white/10 bg-[#151515] px-4 py-3">
                      <p className="font-display text-sm font-bold text-[#F5C400]">
                        {size.label}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#C8C8C8] tabular-nums">
                        {size.inches}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </Reveal>

            <Reveal direction="left" delay={0.08} className="group overflow-hidden rounded-xl border border-white/10 bg-[#151515] lg:col-span-5">
              <FoodImage
                src={IMAGES.pizzaShowcase}
                alt="Oven-baked Chicken Fajita and Chicken Tikka pizza with melted mozzarella"
                aspectClassName="aspect-[4/3]"
                loading="eager"
              />
            </Reveal>
          </div>

          {/* 9 Official Pizza Cards */}
          <StaggerContainer
            staggerDelay={0.06}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {PIZZAS.map((pizza) => {
              const activeSize = selectedSizes[pizza.id] ?? 'medium';

              return (
                <StaggerItem key={pizza.id} className="h-full">
                  <motion.article
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2, ease: LUXURY_EASE }}
                    className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#151515] p-6 transition-colors hover:border-[#F5C400]/45"
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#F5C400]">
                        {pizza.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#C8C8C8]">
                        {pizza.description}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-2 xl:grid-cols-4">
                        {PIZZA_SIZES.map((size) => {
                          const price = pizza.prices[size.key];
                          const isAvailable = price !== null;
                          const isSelected = activeSize === size.key && isAvailable;

                          return (
                            <motion.button
                              key={size.key}
                              type="button"
                              disabled={!isAvailable}
                              whileTap={isAvailable ? { scale: 0.95 } : undefined}
                              onClick={() =>
                                setSelectedSizes((prev) => ({
                                  ...prev,
                                  [pizza.id]: size.key,
                                }))
                              }
                              className={`rounded-lg border px-2.5 py-2.5 text-left transition-colors ${
                                !isAvailable
                                  ? 'cursor-not-allowed border-white/5 bg-[#080817]/50 opacity-60'
                                  : isSelected
                                    ? 'border-[#F5C400] bg-[#080817]'
                                    : 'border-white/10 bg-[#080817]/70 hover:border-white/30'
                              }`}
                            >
                              <span className="block text-[11px] font-medium text-[#C8C8C8]">
                                {size.label} · {size.inches}
                              </span>
                              <span
                                className={`mt-1 block font-mono text-sm font-semibold tabular-nums ${
                                  isAvailable ? 'text-[#F5C400]' : 'text-xs text-[#C8C8C8]'
                                }`}
                              >
                                {isAvailable ? `Rs. ${price}` : 'Not Available'}
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="text-xs text-[#C8C8C8]">
                          Selected:{' '}
                          <strong className="font-semibold text-white">
                            {PIZZA_SIZES.find((s) => s.key === activeSize)?.label}
                          </strong>
                        </span>
                        <motion.a
                          href={getWhatsAppUrl(
                            `Hello Pizza Vibes! I would like to place an order for ${pizza.name} (${PIZZA_SIZES.find((s) => s.key === activeSize)?.label}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ x: 2 }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ED202B] transition-colors hover:text-[#F5C400]"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          <span>Order on WhatsApp</span>
                        </motion.a>
                      </div>
                    </div>
                  </motion.article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Extra Pizza Toppings */}
          <Reveal className="mt-8 rounded-xl border border-[#F5C400]/25 bg-[#151515] p-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h3 className="font-display text-xl font-bold text-[#F5C400]">
                  Extra Pizza Toppings
                </h3>
                <p className="mt-1 text-sm text-[#C8C8C8]">
                  Add extra toppings tailored to your pizza size.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {EXTRA_PIZZA_TOPPINGS.map((topping) => (
                  <motion.div
                    key={topping.size}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.16, ease: LUXURY_EASE }}
                    className="rounded-lg border border-white/10 bg-[#080817] px-4 py-3 text-center"
                  >
                    <span className="block text-xs text-[#C8C8C8]">
                      {topping.size} ({topping.inches})
                    </span>
                    <span className="mt-1 block font-mono text-base font-semibold text-[#F5C400] tabular-nums">
                      Rs. {topping.price}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* B. BURGERS */}
        <StandardCategorySection
          id="burgers"
          label="Burgers"
          items={BURGERS}
          image={IMAGES.zingerBurger}
          imageAlt="Crispy Zinger Burger in a toasted brioche bun"
        />

        {/* C. WRAPS */}
        <StandardCategorySection
          id="wraps"
          label="Wraps"
          items={WRAPS}
          image={IMAGES.wrapsPlatter}
          imageAlt="Freshly toasted Chicken Tikka and Grill Wraps"
        />

        {/* D. CRISP CORNER */}
        <StandardCategorySection
          id="crisp-corner"
          label="Crisp Corner"
          items={CRISP_CORNER}
          image={IMAGES.wingsNuggets}
          imageAlt="Golden fried chicken wings and crispy nuggets with dipping sauces"
        />

        {/* E. FRIES */}
        <StandardCategorySection
          id="fries"
          label="Fries"
          items={FRIES}
          image={IMAGES.loadedFries}
          imageAlt="Loaded Fries topped with melted cheese, chicken, and jalapenos"
        />

        {/* F. SAUCES */}
        <StandardCategorySection
          id="sauces"
          label="Sauces"
          items={SAUCES}
        />

        {/* Bottom Menu Order Bar */}
        <Reveal>
          <section className="rounded-2xl border border-white/10 bg-[#151515] p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#F5C400]">
                  Ready to Place Your Order?
                </h2>
                <p className="mt-2 text-sm text-[#C8C8C8]">
                  Send your order directly via WhatsApp or call {BRAND.phones[0].display} / {BRAND.phones[1].display}.
                </p>
              </div>
              <motion.a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: LUXURY_EASE }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#ED202B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d11923] whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </motion.a>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
