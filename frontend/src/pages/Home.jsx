import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Hero3D from "../components/Hero3D";
import ProductCard from "../components/ProductCard";
import { SkeletonCard } from "../components/Loader";
import API from "../api/client";

// Bulldozed light coffee palette
const theme = {
  cream: "#F5E6D0",
  ivory: "#FFF1DC",
  beige: "#E8D2B5",
  caramel: "#C88928",
  espresso: "#452817",
  mocha: "#654832",
  dark: "#302017",
};

const fallbackCategories = [
  "Construction Wear",
  "Accessories",
  "Work Gear",
];

// Animation variants for the text
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // Time between each line appearing
      delayChildren: 0.5,   // Wait before starting
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  },
};

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // false = PNG image, true = 3D OBJ model
  const [use3D, setUse3D] = useState(false);
  const [heroImageBehind, setHeroImageBehind] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [f, n, c] = await Promise.all([
          API.get("/api/products?limit=4&sort=popularity"),
          API.get("/api/products?limit=4&sort=newest"),
          API.get("/api/categories"),
        ]);
        setFeatured(f.data.items || []);
        setNewArrivals(n.data.items || []);
        setCategories(c.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const categoryItems = categories.length
    ? categories
    : fallbackCategories.map((name) => ({ id: name, name }));

  return (
    <div className="min-h-screen bg-[#A3C4EB] font-sans text-[#b37552] selection:bg-[#C88928] selection:text-[#FFF1DC]">
      {/* FULL-SCREEN HERO */}
      <section className="relative isolate min-h-screen overflow-hidden bg-[#A3C4EB]">
        {/* FULL-SCREEN HERO IMAGE */}
        <motion.div
          className={`pointer-events-none absolute inset-0 h-full w-full ${
            heroImageBehind ? "z-0" : "z-30"
          }`}
        >
          {use3D ? (
            <Hero3D />
          ) : (
            <motion.img
              src="/brand/BullDozedgold.png"
              alt="Bulldozed product"
              initial={{
                opacity: 1,
                scale: 1.04,
              }}
              animate={{
                opacity: 0.18,
                scale: 1,
              }}
              transition={{
                duration: 4,
                ease: [0.22, 1, 0.36, 1],
              }}
              onAnimationComplete={() => {
                setHeroImageBehind(true);
              }}
              className="absolute inset-0 h-full w-full object-cover object-center"
              onError={(event) => {
                event.currentTarget.src =
                  "https://via.placeholder.com/1600x1000/F5E6D0/452817?text=Bulldozed";
              }}
            />
          )}
        </motion.div>

        {/* Soft cream wash keeps hero copy readable without making the image too dark */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#a49b8d]/90 via-[#FFF1DC]/45 to-transparent" />

        <div className="relative z-20 mx-auto grid min-h-screen max-w-[1440px] grid-cols-1 items-center lg:grid-cols-2">
          <div className="relative z-20 px-2 py-24 sm:px-16 lg:px-24">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants} className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B641B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C88928]" />
                Industrial grade essentials
              </motion.div>

              {/* The Animated Text */}
              <h1 className="mb-8 font-serif text-6xl font-normal leading-[1.05] tracking-tight text-[#452817] sm:text-7xl lg:text-[6rem]">
                <motion.span variants={itemVariants} className="block">BUILD</motion.span>
                <motion.span variants={itemVariants} className="block">BOLD.</motion.span>
                <motion.span variants={itemVariants} className="block italic text-[#C88928]">MOVE</motion.span>
                <motion.span variants={itemVariants} className="block">FORWARD.</motion.span>
              </h1>

              <motion.p variants={itemVariants} className="mb-10 max-w-md text-sm leading-relaxed text-[#654832] sm:text-base">
                Premium work gear and essentials built for the relentless.
                Engineered to perform where it matters most.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center bg-[#C88928] px-10 py-4 text-xs font-bold uppercase tracking-widest text-[#FFF1DC] shadow-sm transition hover:bg-[#A96F1D]"
                >
                  Shop now
                </Link>

                <Link
                  to="/products"
                  className="inline-flex items-center justify-center border border-[#9B641B]/60 bg-[#FFF1DC]/75 px-10 py-4 text-xs font-bold uppercase tracking-widest text-[#452817] backdrop-blur-sm transition hover:border-[#C88928] hover:bg-[#E8D2B5]"
                >
                  Explore collection
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURES BAR */}
      <div className="border-b border-[#D7BE9F] bg-[#FFF1DC] text-[#452817]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#D7BE9F] sm:grid-cols-2 lg:grid-cols-4 sm:divide-y-0 sm:divide-x">
          <div className="group flex items-center gap-4 p-8 transition hover:bg-[#E8D2B5]/50">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C88928]/50 transition-transform duration-500 group-hover:rotate-[360deg]">
              <svg className="h-4 w-4 text-[#A96F1D]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider">Free Shipping</h3>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-[#80634A]">On Orders Above ₹5,000</p>
            </div>
          </div>

          <div className="group flex items-center gap-4 p-8 transition hover:bg-[#E8D2B5]/50">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C88928]/50 transition-transform duration-500 group-hover:rotate-[360deg]">
              <svg className="h-4 w-4 text-[#A96F1D]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider">Money Back</h3>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-[#80634A]">30 Days Guarantee</p>
            </div>
          </div>

          <div className="group flex items-center gap-4 p-8 transition hover:bg-[#E8D2B5]/50">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C88928]/50 transition-transform duration-500 group-hover:rotate-[360deg]">
              <svg className="h-4 w-4 text-[#A96F1D]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 4.582A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
              </svg>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider">Timely Shipping</h3>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-[#80634A]">Across the globe</p>
            </div>
          </div>

          <div className="group flex items-center gap-4 p-8 transition hover:bg-[#E8D2B5]/50">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C88928]/50 transition-transform duration-500 group-hover:rotate-[360deg]">
              <svg className="h-4 w-4 text-[#A96F1D]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider">Secure Payment</h3>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-[#80634A]">100% Protected</p>
            </div>
          </div>
        </div>
      </div>

      {/* ✨ CHANGED CATEGORIES SECTION ✨ */}
      <section className="relative overflow-hidden border-y border-[#A3C4EB] bg-[#D4D0CF]">
        <div className="mx-auto grid min-h-[600px] max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 xl:px-16">

          {/* LEFT: 3D PRODUCT MODEL */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative h-[380px] w-full sm:h-[480px] lg:h-[550px]"
          >
            <div className="absolute inset-0">
              <Hero3D />
            </div>
          </motion.div>

          {/* RIGHT: TEXT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col items-start py-8"
          >
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.3em] text-[#C88928]">
              DISCOVER BULLDOZED
            </p>

            <h2 className="font-serif text-5xl font-bold uppercase leading-[1.05] tracking-tight text-[#452817] sm:text-6xl lg:text-7xl">
              FUEL YOUR
              <br />
              NEXT SHIFT.
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#654832] sm:text-base">
              Meet Bulldozed Energy Gum. Made for those who push harder,
              stay focused and keep moving forward. Bring more energy
              to every challenge and make every moment count.
            </p>

            <Link
              to="/products"
              className="group mt-10 inline-flex items-center gap-8 bg-[#C88928] px-10 py-5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#452817]"
            >
              EXPLORE PRODUCTS

              <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>
          </motion.div>

        </div>
      </section>


      {/* FEATURED */}
      <section className="border-y border-[#A3C4EB] bg-[#D4D0CF] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7654]">
                Best sellers
              </p>
              <h2 className="font-serif text-4xl text-[#452817] sm:text-5xl">FEATURED GEAR</h2>
            </div>
            <Link
              to="/products"
              className="hidden border-b border-[#C88928] pb-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#80521B] transition hover:opacity-60 sm:block"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loading
              ? [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
              : featured.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
          </div>
        </div>
      </section>

      {/* WHY BULLDOZED */} 
      
      <section className="bg-[#D4D0CF]">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid items-center gap-12 lg:grid-cols-2">

            {/* Image - Same Background as Section */}
            <div className="relative aspect-square w-full bg-[#D6D3CE]">
              <img
                src="/brand/BullDozedneon.png"
                alt="Bulldozed product collection"
                className="h-full w-full object-contain transition-transform duration-700 hover:scale-105"
                onError={(e) => { e.target.style.display = "none"; }}
              />
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#77736D]">
                Why Bulldozed
              </p>

              <h2 className="mt-4 font-serif text-4xl leading-tight text-[#292825] sm:text-5xl">
                BUILT <br /> DIFFERENT.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#55524D]">
                Industrial-grade materials, purposeful details and a lifetime of
                hard work in mind. Every product earns its place.
              </p>

              <div className="mt-10 grid border-t border-[#AAA69F] sm:grid-cols-3">
                {[
                  ["Industrial", "Grade"],
                  ["Precision", "Engineered"],
                  ["Lifetime", "Warranty"],
                ].map(([top, bottom]) => (
                  <div
                    key={top}
                    className="border-b border-[#AAA69F] py-6 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:pr-4"
                  >
                    <div className="text-sm font-bold uppercase text-[#292825]">
                      {top}
                    </div>
                    <div className="mt-1 text-[10px] uppercase tracking-widest text-[#77736D]">
                      {bottom}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* REVIEWS */}
      <section className="border-y border-[#D7BE9F] bg-[#E8D2B5]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 xl:px-16">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7654]">
              Crew reports
            </p>
            <h2 className="mt-3 font-serif text-4xl text-[#452817] sm:text-5xl">
              FIELD TESTED.
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              ["“The boots handle long shifts and rough ground better than anything we've used.”", "Site supervisor"],
              ["“Fast delivery, solid build quality and gear that actually feels made for the job.”", "Workshop lead"],
            ].map(([quote, role]) => (
              <blockquote key={role} className="border border-[#D7BE9F] bg-[#FFF1DC] p-8">
                <p className="text-sm leading-relaxed text-[#654832]">{quote}</p>
                <footer className="mt-6 text-[10px] font-bold uppercase tracking-widest text-[#9B7654]">
                  — {role}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-12 flex items-end justify-between border-b border-[#D7BE9F] pb-6">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7654]">
              Just landed
            </p>
            <h2 className="font-serif text-4xl text-[#452817] sm:text-5xl">NEW ARRIVALS</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
            : newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="border-t border-[#D7BE9F] bg-[#302017] text-[#FFF1DC]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center lg:px-12 xl:px-16">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E4BD83]">
              Join the crew
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
              GET 10% OFF YOUR FIRST ORDER.
            </h2>
          </div>
          <form
            className="flex w-full max-w-md border-b border-[#E4BD83] pb-2"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              aria-label="Email address"
              type="email"
              required
              placeholder="Email address"
              className="min-w-0 flex-1 bg-transparent text-sm text-[#FFF1DC] outline-none placeholder:text-[#D7BE9F]/70"
            />
            <button
              type="submit"
              className="text-sm font-bold uppercase tracking-widest text-[#E4BD83] transition hover:opacity-70"
            >
              Submit
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}