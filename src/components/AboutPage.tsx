import { motion, useReducedMotion } from "framer-motion";
import { navigate } from "../lib/router";
import { WA_NUMBER, waLink } from "../lib/whatsapp";

const easeSoft = [0.25, 1, 0.5, 1] as const;

const TEAM_PHOTO = "/assets/images/about/founders-with-mirumbani.jpg";
const WA_DISPLAY = `+${WA_NUMBER.slice(0, 3)} ${WA_NUMBER.slice(3, 6)} ${WA_NUMBER.slice(6, 9)} ${WA_NUMBER.slice(9)}`;

const PHILOSOPHIES = [
  {
    name: "Harakati",
    pursuit: "The pursuit of dignity",
    body: "Creating meaningful work, expanding human opportunity and demonstrating that enterprise can be a vehicle for social transformation.",
    accent: "text-hze-teal",
    border: "border-hze-teal",
  },
  {
    name: "ENZI",
    pursuit: "The pursuit of excellence",
    body: "Honouring Tanzanian coffee through artisanal roasting, experimentation, craftsmanship and a deeper appreciation of provenance.",
    accent: "text-enzi-db",
    border: "border-enzi-db",
  },
];

const REGIONS = ["Karatu", "Kilimanjaro", "Kigoma", "Mbinga"];

const EXCELLENCE = [
  {
    title: "Intentional selection",
    body: "We work exclusively with specialty-grade coffees, selecting AAA, AA, AB and Peaberry grades with particular attention to uniformity and quality.",
  },
  {
    title: "Precision roasting",
    body: "We develop roast profiles that respect the individual characteristics of each coffee rather than imposing a uniform flavour identity.",
  },
  {
    title: "Sensory exploration",
    body: "Through cupping, experimentation and continuous learning, we seek to understand the potential of each coffee.",
  },
  {
    title: "Distinctive expressions",
    body: "Our portfolio spans single-origin coffees and intentionally developed blends, offering different experiences rather than a hierarchy of good and better coffee.",
  },
];

const ECOSYSTEM = [
  "Artisanal roasting",
  "Coffeehouses",
  "Subscriptions",
  "Coffee education",
  "Curated experiences",
  "Direct supply partnerships",
];

const Eyebrow = ({ children, color = "text-hze-red" }: { children: React.ReactNode; color?: string }) => (
  <p className={`font-sans text-xs font-medium tracking-[0.22em] uppercase mb-3.5 ${color}`}>{children}</p>
);

const H2 = ({ children, className = "text-ink" }: { children: React.ReactNode; className?: string }) => (
  <h2
    className={`font-condensed font-bold uppercase text-[clamp(34px,4.5vw,56px)] leading-[0.95] m-0 mb-6 ${className}`}
  >
    {children}
  </h2>
);

export default function AboutPage() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? undefined : { opacity: 0, y: 22 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.6, ease: easeSoft, delay },
  });

  return (
    <main id="main-content" className="relative bg-cream-aged text-ink pt-16 sm:pt-20">
      {/* ------------------------------------------------------------- Hero */}
      <section className="px-4 sm:px-8 pt-10 sm:pt-16 pb-14 sm:pb-20">
        <div className="max-w-[1160px] mx-auto">
          <button
            type="button"
            onClick={() => navigate("home")}
            className="font-sans text-sm text-ink/55 hover:text-enzi-db transition-colors mb-8 inline-flex items-center gap-2"
          >
            <span aria-hidden>←</span> Back to hze
          </button>

          <motion.div {...fadeUp()} className="max-w-[860px]">
            <p className="font-display italic font-medium text-[20px] sm:text-[24px] text-bronze-deep mb-4">
              A movement built through coffee.
            </p>
            <h1 className="font-condensed font-bold uppercase text-[clamp(44px,12vw,104px)] leading-[0.9] m-0 text-ink">
              Two philosophies.
              <br />
              <span className="text-teal-deep">One movement.</span>
            </h1>
            <p className="font-display font-light text-[20px] sm:text-[23px] leading-[1.45] text-ink/80 mt-7 max-w-[680px]">
              Harakati za Enzi is a Tanzanian specialty coffee company born from the
              convergence of two complementary philosophies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-12">
            {PHILOSOPHIES.map((p, i) => (
              <motion.article
                key={p.name}
                {...fadeUp(0.08 * (i + 1))}
                className={`bg-cream-pale border-t-[6px] ${p.border} p-7 sm:p-9 shadow-[0_4px_24px_rgba(28,20,8,0.08)]`}
              >
                <h3 className={`font-condensed font-bold uppercase text-[40px] sm:text-[48px] leading-none m-0 ${p.accent}`}>
                  {p.name}
                </h3>
                <p className="font-sans text-xs font-medium tracking-[0.18em] uppercase text-ink/55 mt-3 mb-4">
                  {p.pursuit}
                </p>
                <p className="font-sans text-[16px] sm:text-[17px] leading-relaxed text-ink/75 m-0">{p.body}</p>
              </motion.article>
            ))}
          </div>

          <motion.p
            {...fadeUp(0.2)}
            className="font-display italic text-[20px] sm:text-[24px] leading-[1.45] text-center text-ink/85 mt-12 max-w-[760px] mx-auto"
          >
            <span aria-hidden className="text-hze-red">✿ </span>
            Together, they form Harakati za Enzi: a movement that uses coffee to create
            economic, human and cultural value.
            <span aria-hidden className="text-hze-red"> ✿</span>
          </motion.p>
        </div>
      </section>

      <div aria-hidden className="khanga-divider" />

      {/* ---------------------------------------------------------- Origin */}
      <section className="bg-teal-deep text-cream-aged px-4 sm:px-8 py-16 sm:py-22">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-center">
          <motion.div {...fadeUp()}>
            <Eyebrow color="text-sand">Origin</Eyebrow>
            <H2 className="text-cream-aged">Tanzania is our centre, not our backdrop.</H2>
            <p className="font-display italic text-[20px] sm:text-[22px] leading-[1.45] text-cream-aged/90 mb-6">
              We believe Tanzania should be known not only for the coffee it grows, but
              also for the coffee it crafts.
            </p>
            <div className="space-y-4 font-sans text-[16px] sm:text-[17px] leading-relaxed text-cream-aged/80">
              <p>
                Tanzania produces extraordinary coffee. Yet much of the value, recognition
                and storytelling associated with that coffee is created elsewhere.
              </p>
              <p>
                From the highlands of Karatu and Kilimanjaro to the landscapes of Kigoma and
                Mbinga, we explore the diversity of Tanzanian coffee, celebrating the
                distinctive expressions of its geography, varieties, processing methods and
                people.
              </p>
              <p className="text-cream-aged font-medium">
                Our ambition is to create products at origin that stand alongside the finest
                coffees anywhere in the world.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2.5 mt-7" aria-label="Regions we source from">
              {REGIONS.map((r) => (
                <li
                  key={r}
                  className="font-sans text-xs tracking-[0.16em] uppercase border border-sand/50 text-sand px-3.5 py-1.5 rounded-full"
                >
                  {r}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.figure {...fadeUp(0.1)} className="m-0">
            <div className="border-[10px] border-hze-teal bg-ink shadow-[0_8px_40px_rgba(0,0,0,0.3)] rotate-1">
              <img
                src={TEAM_PHOTO}
                alt="Five people holding bags of Mirumbani coffee from Harakati za Enzi"
                className="block w-full h-[300px] sm:h-[440px] object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="font-sans text-sm leading-relaxed text-cream-aged/70 mt-5">
              <span aria-hidden className="text-sand">◈ </span>
              HZE co-founders Fred Sabuni, Isaya Molle and Arthur Kyara with Zitto and Anna
              of Mirumbani, the farmers of our Kigoma estate, who sell all of their Kigoma
              coffee to HZE.
            </figcaption>
          </motion.figure>
        </div>
      </section>

      {/* ------------------------------------------------------ Excellence */}
      <section className="px-4 sm:px-8 py-16 sm:py-22">
        <div className="max-w-[1160px] mx-auto">
          <motion.div {...fadeUp()} className="max-w-[720px]">
            <Eyebrow>Craft</Eyebrow>
            <H2>Excellence is a discipline.</H2>
            <p className="font-display italic font-light text-lg sm:text-xl text-ink/70 m-0 mb-10">
              We approach coffee as both a science and a craft. Every decision, from green
              bean selection to the development of a roast profile, contributes to the
              experience in the cup.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXCELLENCE.map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp(0.06 * i)}
                className="border-t-2 border-bronze-deep/30 pt-5"
              >
                <span aria-hidden className="text-enzi-db text-xl">◈</span>
                <h3 className="font-condensed font-bold uppercase text-2xl tracking-[0.03em] mt-2 mb-2.5 text-ink">
                  {item.title}
                </h3>
                <p className="font-sans text-[15px] leading-relaxed text-ink/70 m-0">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- Everyday cup */}
      <section className="bg-ink text-cream-aged px-4 sm:px-8 py-16 sm:py-20">
        <motion.div {...fadeUp()} className="max-w-[860px] mx-auto text-center">
          <Eyebrow color="text-sand">Kahawa Kama Kawa</Eyebrow>
          <H2 className="text-cream-aged">Our everyday is their premium.</H2>
          <p className="font-sans text-[16px] sm:text-[18px] leading-relaxed text-cream-aged/80 m-0">
            We reject the idea that exceptional coffee should be reserved for exceptional
            occasions. Through our Kahawa Kama Kawa everyday offering, distinctive
            single-origin selections and signature blends, we make specialty coffee an
            accessible daily ritual without compromising our commitment to quality.
          </p>
          <button
            type="button"
            onClick={() => navigate("rituals")}
            className="btn-press bg-enzi-db hover:bg-coffee-gold text-white font-sans font-medium text-[17px] px-8 py-4 rounded-full transition-colors min-h-[48px] mt-8"
          >
            Find your ritual →
          </button>
        </motion.div>
      </section>

      {/* ------------------------------------------- Ecosystem + partners */}
      <section className="px-4 sm:px-8 py-16 sm:py-22">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div {...fadeUp()}>
            <Eyebrow color="text-hze-teal">Ecosystem</Eyebrow>
            <H2>More than a roastery.</H2>
            <ul className="flex flex-wrap gap-2.5 mb-6">
              {ECOSYSTEM.map((e) => (
                <li
                  key={e}
                  className="font-sans text-sm bg-cream-pale border border-bronze-deep/20 text-ink/80 px-4 py-2 rounded-full"
                >
                  {e}
                </li>
              ))}
            </ul>
            <div className="space-y-4 font-sans text-[16px] sm:text-[17px] leading-relaxed text-ink/75">
              <p>
                Our spaces in Victoria and Mbezi Beach serve as living expressions of our
                philosophy — places where coffee intersects with art, literature, design,
                conversation and community.
              </p>
              <p className="font-display italic text-[19px] text-ink/85">
                Every product we create is an opportunity to express contemporary Tanzanian
                identity.
              </p>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.1)}>
            <Eyebrow>Partnerships</Eyebrow>
            <H2>Beyond supplying beans.</H2>
            <div className="space-y-4 font-sans text-[16px] sm:text-[17px] leading-relaxed text-ink/75">
              <p>
                We seek partnerships with people and businesses that share an appreciation
                for quality, consistency and meaningful provenance.
              </p>
              <p>
                Whether you are creating a coffee experience for your customers, your team or
                your own home, we help you discover coffees suited to your preferences,
                brewing methods and needs.
              </p>
              <p>
                Through coffee selection, sensory experiences and direct relationships, we
                want to deepen not only what people drink, but also their understanding of
                what they drink.
              </p>
            </div>
            <a
              href={waLink("Habari HZE! I'd like to talk about a coffee partnership.")}
              target="_blank"
              rel="noreferrer"
              className="btn-press inline-flex items-center border-2 border-bronze-deep/35 hover:border-enzi-db text-ink font-sans font-medium text-[17px] px-7 py-3.5 rounded-full transition-colors min-h-[48px] mt-7"
            >
              Talk to us about partnering →
            </a>
          </motion.div>
        </div>
      </section>

      <div aria-hidden className="khanga-divider" />

      {/* ------------------------------------------------------------ Close */}
      <section className="bg-cream-warm px-4 sm:px-8 py-16 sm:py-20">
        <motion.div {...fadeUp()} className="max-w-[860px] mx-auto text-center">
          <p className="font-display italic text-[22px] sm:text-[26px] text-bronze-deep m-0 mb-3">
            Community is the culture.
          </p>
          <h2 className="font-condensed font-bold uppercase text-[clamp(44px,9vw,88px)] leading-[0.92] m-0 text-ink">
            Taste Tanzania.
          </h2>
          <p className="font-sans text-[15px] text-ink/60 mt-6">
            Visit us at HZE Victoria · Mbezi Beach, Dar es Salaam · Call {WA_DISPLAY}
          </p>
          <div className="flex justify-center gap-3.5 mt-8 flex-wrap">
            <button
              type="button"
              onClick={() => navigate("home", "products")}
              className="btn-press bg-enzi-db hover:bg-bronze-deep text-white font-sans font-medium text-[17px] px-8 py-4 rounded-full transition-colors min-h-[48px]"
            >
              Join the movement →
            </button>
            <button
              type="button"
              onClick={() => navigate("home", "contact")}
              className="btn-press border-2 border-bronze-deep/35 hover:border-enzi-db text-ink font-sans font-medium text-[17px] px-7 py-3.5 rounded-full transition-colors min-h-[48px]"
            >
              Visit us
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
