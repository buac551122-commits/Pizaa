import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Clock, Flame, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import {
  BRAND,
  BURGERS,
  CRISP_CORNER,
  FRIES,
  IMAGES,
  PIZZAS,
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

const FEATURED_PIZZAS = PIZZAS.filter((p) => p.featured);

const POPULAR_ITEMS = [
  {
    category: 'Burgers',
    item: BURGERS[1],
    image: IMAGES.zingerBurger,
    alt: 'Crispy Double Zinger Burger in a toasted sesame bun',
    anchor: '/menu#burgers',
  },
  {
    category: 'Fries',
    item: FRIES[3],
    image: IMAGES.loadedFries,
    alt: 'Loaded Fries topped with melted cheese, chicken, and jalapenos',
    anchor: '/menu#fries',
  },
  {
    category: 'Crisp Corner',
    item: CRISP_CORNER[1],
    image: IMAGES.wingsNuggets,
    alt: 'Hot Wings and crispy nuggets with dipping sauces',
    anchor: '/menu#crisp-corner',
  },
  {
    category: 'Wraps',
    item: WRAPS[3],
    image: IMAGES.wrapsPlatter,
    alt: 'Freshly toasted Pizza Wrap sliced on dark slate',
    anchor: '/menu#wraps',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Fresh Ingredients',
    description:
      'Every pizza crust, marinated chicken cut, crisp vegetable, and signature sauce is prepared fresh for rich flavor in every slice.',
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'Delicious Flavors',
    description:
      'From signature Chicken Fajita and Chicken Tikka to bold Peri Peri and Pizza Vibes Special, every recipe hits the right balance of spice and melt.',
    icon: Flame,
  },
  {
    number: '03',
    title: 'Fast Delivery',
    description:
      'Quick order confirmation over WhatsApp and phone keeps your food moving hot from our Johar Town kitchen straight to your door.',
    icon: Clock,
  },
  {
    number: '04',
    title: 'Quality Food',
    description:
      'Consistent portions, generous toppings, and clean kitchen standards ensure every pizza, burger, wrap, and fries platter delivers.',
    icon: ShieldCheck,
  },
];

const GALLERY_ITEMS = [
  {
    src: IMAGES.heroPizza,
    alt: 'Stone-baked supreme pizza with melted mozzarella and fresh herbs',
    caption: 'Signature Pizzas',
    to: '/menu#pizzas',
  },
  {
    src: IMAGES.pizzaShowcase,
    alt: 'Chicken Fajita and Tikka style gourmet pizza on dark slate',
    caption: 'Chicken Fajita & Tikka',
    to: '/menu#pizzas',
  },
  {
    src: IMAGES.zingerBurger,
    alt: 'Crispy golden Zinger Burger with melted cheese and lettuce',
    caption: 'Crispy Zinger Burgers',
    to: '/menu#burgers',
  },
  {
    src: IMAGES.loadedFries,
    alt: 'Loaded Fries with melted cheese, seasoned chicken, and jalapenos',
    caption: 'Loaded & Pizza Fries',
    to: '/menu#fries',
  },
  {
    src: IMAGES.wingsNuggets,
    alt: 'Golden fried hot chicken wings and nuggets with dipping sauces',
    caption: 'Crisp Corner Wings & Nuggets',
    to: '/menu#crisp-corner',
  },
  {
    src: IMAGES.wrapsPlatter,
    alt: 'Grilled and tikka chicken wraps sliced on dark stone',
    caption: 'Toasted Wraps',
    to: '/menu#wraps',
  },
];

const TESTIMONIAL_SLOTS = [
  {
    label: 'Guest Experience · Dine-In & Takeaway',
    quote:
      'Reserved for verified feedback from Pizza Vibes dine-in and takeaway guests in Johar Town, Lahore.',
    attribution: 'Client Demo Slot 01 — Replace with verified customer quote',
  },
  {
    label: 'Guest Experience · Pizza & Sides',
    quote:
      'Showcase space for authentic customer reviews highlighting favorite pizzas, burgers, and loaded fries.',
    attribution: 'Client Demo Slot 02 — Replace with verified customer quote',
  },
  {
    label: 'Guest Experience · Delivery Orders',
    quote:
      'Ready to feature real delivery feedback once live customer testimonials are collected via WhatsApp.',
    attribution: 'Client Demo Slot 03 — Replace with verified customer quote',
  },
];

export function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#080817]">
        <div className="absolute inset-0">
          <motion.img
            src={IMAGES.heroPizza}
            alt="Freshly baked Pizza Vibes supreme pizza on dark obsidian slate"
            referrerPolicy="no-referrer"
            initial={{ scale: 1.07, opacity: 0.3 }}
            animate={{ scale: 1, opacity: 0.55 }}
            transition={{ duration: 1.15, ease: LUXURY_EASE }}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#080817] via-[#080817]/85 to-[#080817]/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080817] via-transparent to-[#080817]/60"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: LUXURY_EASE }}
              className="font-display text-sm font-bold tracking-[0.26em] text-[#F5C400]"
            >
              {BRAND.name} · {BRAND.tagline}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: LUXURY_EASE }}
              className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Taste The Vibes. <span className="text-[#F5C400]">Love Every Slice.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: LUXURY_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#C8C8C8] sm:text-lg"
            >
              Freshly prepared pizzas, delicious burgers, crispy fries and mouthwatering flavors. Experience the real taste of Pizza Vibes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: LUXURY_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.16, ease: LUXURY_EASE }}>
                <Link
                  to="/menu"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#ED202B] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#d11923] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C400]"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: LUXURY_EASE }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#F5C400]/70 bg-[#080817]/75 px-6 py-3 text-sm font-semibold text-[#F5C400] backdrop-blur-sm transition-colors duration-200 hover:bg-[#F5C400] hover:text-[#080817] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C400]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </motion.a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.48, ease: LUXURY_EASE }}
              className="mt-8 text-xs font-medium tracking-wide text-[#C8C8C8]"
            >
              {BRAND.address}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Featured Pizza Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#ED202B]">
              Signature Selection
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F5C400] sm:text-4xl">
              Featured Pizzas
            </h2>
          </div>
          <Link
            to="/menu#pizzas"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#F5C400] whitespace-nowrap"
          >
            <span>View all 9 pizzas</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <Reveal direction="right" className="group overflow-hidden rounded-xl border border-white/10 bg-[#151515] lg:col-span-5">
            <FoodImage
              src={IMAGES.pizzaShowcase}
              alt="Freshly baked Chicken Fajita and Chicken Tikka pizza from Pizza Vibes"
              aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto"
            />
          </Reveal>

          <StaggerContainer
            staggerDelay={0.08}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7"
          >
            {FEATURED_PIZZAS.map((pizza) => (
              <StaggerItem key={pizza.id} className="h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#151515] p-6 transition-colors hover:border-[#F5C400]/45"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-bold text-[#F5C400]">
                        {pizza.name}
                      </h3>
                      <span className="text-xs font-medium text-[#C8C8C8] tabular-nums whitespace-nowrap">
                        {pizza.prices.small !== null
                          ? `From Rs. ${pizza.prices.small}`
                          : `From Rs. ${pizza.prices.medium}`}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#C8C8C8]">
                      {pizza.description}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-4 gap-2 border-t border-white/10 pt-4 text-center">
                    <div>
                      <span className="block text-[11px] text-[#C8C8C8]">Small 8&quot;</span>
                      <span className="mt-0.5 block font-mono text-sm font-semibold text-white tabular-nums">
                        {pizza.prices.small !== null ? pizza.prices.small : 'N/A'}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#C8C8C8]">Med 10&quot;</span>
                      <span className="mt-0.5 block font-mono text-sm font-semibold text-[#F5C400] tabular-nums">
                        {pizza.prices.medium}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#C8C8C8]">Large 14&quot;</span>
                      <span className="mt-0.5 block font-mono text-sm font-semibold text-[#F5C400] tabular-nums">
                        {pizza.prices.large}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#C8C8C8]">Fam 16&quot;</span>
                      <span className="mt-0.5 block font-mono text-sm font-semibold text-[#F5C400] tabular-nums">
                        {pizza.prices.family}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Popular Food Items */}
      <section className="border-y border-white/10 bg-[#151515]/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#ED202B]">
                Crowd Favorites
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F5C400] sm:text-4xl">
                Popular Food Items
              </h2>
            </div>
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#F5C400] whitespace-nowrap"
            >
              <span>Explore full menu</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerContainer
            staggerDelay={0.08}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {POPULAR_ITEMS.map(({ category, item, image, alt, anchor }) => (
              <StaggerItem key={item.id} className="h-full">
                <motion.div
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="h-full"
                >
                  <Link
                    to={anchor}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#151515] transition-colors hover:border-[#F5C400]/50"
                  >
                    <FoodImage src={image} alt={alt} aspectClassName="aspect-[4/3]" />
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs font-medium text-[#C8C8C8]">{category}</p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-white transition-colors group-hover:text-[#F5C400]">
                          {item.name}
                        </h3>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                        <span className="font-mono text-base font-semibold text-[#F5C400] tabular-nums">
                          Rs. {item.price}
                        </span>
                        <span className="text-xs font-semibold text-[#ED202B] group-hover:underline">
                          View in Menu
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Why Choose Pizza Vibes */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#ED202B]">
            Our Standard
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F5C400] sm:text-4xl">
            Why Choose Pizza Vibes?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#C8C8C8]">
            Every order in Johar Town is prepared to bring bold taste, crisp texture, and dependable warmth to your table.
          </p>
        </Reveal>

        <StaggerContainer
          staggerDelay={0.08}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WHY_CHOOSE_ITEMS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.number} className="h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="group h-full rounded-xl border border-white/10 bg-[#151515] p-6 transition-colors hover:border-[#F5C400]/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#F5C400] tabular-nums">
                      {pillar.number}.
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#ED202B] transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C8C8C8]">
                    {pillar.description}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Food Gallery */}
      <section className="border-t border-white/10 bg-[#151515]/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#ED202B]">
                From Our Kitchen
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F5C400] sm:text-4xl">
                Food Gallery
              </h2>
            </div>
            <Link
              to="/menu"
              className="text-sm font-semibold text-[#C8C8C8] transition-colors hover:text-[#F5C400]"
            >
              Browse complete menu →
            </Link>
          </Reveal>

          <StaggerContainer
            staggerDelay={0.07}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {GALLERY_ITEMS.map((item) => (
              <StaggerItem key={item.caption}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                >
                  <Link
                    to={item.to}
                    className="group relative block overflow-hidden rounded-xl border border-white/10 bg-[#151515] transition-colors hover:border-[#F5C400]/45"
                  >
                    <FoodImage
                      src={item.src}
                      alt={item.alt}
                      aspectClassName="aspect-[4/3]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080817]/90 via-[#080817]/20 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
                      <span className="font-display text-lg font-semibold text-white transition-colors group-hover:text-[#F5C400]">
                        {item.caption}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-[#F5C400] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Customer Testimonials Design Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#ED202B]">
              Community Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F5C400] sm:text-4xl">
              Customer Testimonials
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C8C8C8]">
              Designed layout ready to display verified reviews from Pizza Vibes guests in Johar Town. No placeholder ratings or fabricated reviews are shown.
            </p>
          </div>
          <motion.a
            href={getWhatsAppUrl('Hello Pizza Vibes! I would like to share feedback about my order.')}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: LUXURY_EASE }}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#151515] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#F5C400]/60 hover:text-[#F5C400] whitespace-nowrap"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>Share Feedback on WhatsApp</span>
          </motion.a>
        </Reveal>

        <StaggerContainer
          staggerDelay={0.08}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {TESTIMONIAL_SLOTS.map((slot) => (
            <StaggerItem key={slot.attribution} className="h-full">
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: LUXURY_EASE }}
                className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#151515] p-6 transition-colors hover:border-[#F5C400]/35"
              >
                <div>
                  <p className="text-xs font-semibold text-[#F5C400]">{slot.label}</p>
                  <p className="mt-4 text-sm leading-relaxed text-white">
                    &ldquo;{slot.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs text-[#C8C8C8]">
                  {slot.attribution}
                </p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Final Call-To-Action */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-[#F5C400]/25 bg-[#151515] px-6 py-12 sm:px-12 sm:py-16">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-display text-xs font-bold tracking-[0.24em] text-[#ED202B]">
                  {BRAND.name} · {BRAND.tagline}
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold text-[#F5C400] sm:text-4xl">
                  Craving Hot Pizza, Zinger Burgers, or Loaded Fries Tonight?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#C8C8C8]">
                  Place your order directly on WhatsApp or call us for Johar Town delivery and takeaway at {BRAND.address}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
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

                <motion.a
                  href={BRAND.phones[0].href}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16, ease: LUXURY_EASE }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#080817] px-5 py-3 text-sm font-semibold text-white tabular-nums transition-colors hover:border-[#F5C400] hover:text-[#F5C400] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
                  <span>{BRAND.phones[0].display}</span>
                </motion.a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
