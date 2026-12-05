import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Flame, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { BRAND, IMAGES, getWhatsAppUrl } from '../data/restaurant';
import { FoodImage } from '../components/FoodImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  LUXURY_EASE,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

const ABOUT_PILLARS = [
  {
    title: 'Fresh Ingredients',
    description:
      'We start every order with fresh dough, crisp vegetables, seasoned chicken cuts, and rich cheeses so every slice and burger tastes vibrant.',
    icon: Leaf,
  },
  {
    title: 'Quality & Taste',
    description:
      'Consistent preparation, balanced spices, and careful baking ensure every pizza, wrap, and fries platter leaves our kitchen at its best.',
    icon: ShieldCheck,
  },
  {
    title: 'Fast Delivery',
    description:
      'Direct phone lines and instant WhatsApp ordering help get your meal prepared quickly and delivered hot across Johar Town and nearby blocks.',
    icon: Truck,
  },
];

export function AboutPage() {
  return (
    <div>
      {/* Opening Header */}
      <section className="border-b border-white/10 bg-[#151515]/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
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
            About Pizza Vibes
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: LUXURY_EASE }}
            className="mt-6 max-w-3xl text-lg leading-relaxed text-white"
          >
            Welcome to Pizza Vibes, where every bite brings happiness and every flavor creates a memory. We are passionate about serving delicious pizzas, juicy burgers, crispy fries and mouthwatering fast food. Our goal is to deliver great taste, quality and a memorable food experience to every customer.
          </motion.p>
        </div>
      </section>

      {/* Two-Column Story Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <Reveal direction="right" className="flex flex-col justify-center space-y-6 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#ED202B]">
                01. Our Story
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F5C400]">
                Crafted in Johar Town for True Flavor Lovers
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#C8C8C8]">
              Located at {BRAND.address}, Pizza Vibes brings together oven-fresh specialty pizzas, crunchy zinger and grilled burgers, loaded fries, wraps, and crispy wings in one inviting destination.
            </p>
            <p className="text-base leading-relaxed text-[#C8C8C8]">
              Whether you are sharing a 16-inch Family pizza with friends or ordering a quick Zinger Wrap and Fries, our focus remains straightforward: honest portions, bold seasoning, and warm hospitality every single day.
            </p>
          </Reveal>

          <Reveal direction="left" delay={0.08} className="group overflow-hidden rounded-xl border border-white/10 bg-[#151515] lg:col-span-6">
            <FoodImage
              src={IMAGES.pizzaShowcase}
              alt="Freshly baked specialty pizza served at Pizza Vibes in Johar Town"
              aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto"
            />
          </Reveal>
        </div>
      </section>

      {/* Two-Column Passion Section */}
      <section className="border-y border-white/10 bg-[#151515]/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <Reveal direction="right" className="group order-2 overflow-hidden rounded-xl border border-white/10 bg-[#151515] lg:order-1 lg:col-span-6">
              <FoodImage
                src={IMAGES.zingerBurger}
                alt="Golden crispy Zinger Burger with melted cheddar and fresh greens"
                aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto"
              />
            </Reveal>

            <Reveal direction="left" delay={0.08} className="order-1 flex flex-col justify-center space-y-6 lg:order-2 lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#ED202B]">
                <Flame className="h-4 w-4" aria-hidden="true" />
                <span>02. Our Passion for Food</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-[#F5C400]">
                Bold Toppings, Golden Crisp &amp; Signature Sauces
              </h2>
              <p className="text-base leading-relaxed text-[#C8C8C8]">
                Great fast food is built on contrast: crisp crusts and golden-fried fillets paired with tender marinated chicken, melted mozzarella, and house sauces including Garlic, BBQ, Jalapeno, and Hot &amp; Spicy.
              </p>
              <p className="text-base leading-relaxed text-[#C8C8C8]">
                From our signature Pizza Vibes Special to classic Chicken Tikka and Chicken Fajita, every item on our menu is designed to reload your mood from the very first bite.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.16, ease: LUXURY_EASE }}>
                  <Link
                    to="/menu"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#ED202B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d11923]"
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#F5C400]/60 px-5 py-2.5 text-sm font-semibold text-[#F5C400] transition-colors hover:bg-[#F5C400] hover:text-[#080817]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Order on WhatsApp</span>
                </motion.a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Commitments: Fresh Ingredients, Quality & Taste, Fast Delivery */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#ED202B]">
            03. What We Stand For
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F5C400]">
            Fresh Ingredients, Quality &amp; Fast Delivery
          </h2>
        </Reveal>

        <StaggerContainer
          staggerDelay={0.09}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {ABOUT_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.title} className="h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="group h-full rounded-xl border border-white/10 bg-[#151515] p-7 transition-colors hover:border-[#F5C400]/45"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#F5C400]/30 bg-[#080817] text-[#F5C400] transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C8C8C8]">
                    {pillar.description}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>
    </div>
  );
}
