import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const DISPLAY = "'Playfair Display', Georgia, serif";
const BODY = "'Inter', system-ui, sans-serif";

const PORTRAIT =
  'https://images.unsplash.com/photo-1753164597539-af93605a9178?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080';
const STUDIO =
  'https://images.unsplash.com/photo-1764588037085-a78240016f8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080';

const services = [
  { title: 'Brand Identity', desc: 'Complete visual systems from strategy to execution.' },
  { title: 'Art Direction', desc: 'Creative vision for campaigns, editorial and digital.' },
  { title: 'Typography', desc: 'Custom lettering and typographic systems.' },
  { title: 'Motion Design', desc: 'Kinetic identities and animated experiences.' },
  { title: 'Editorial Design', desc: 'Publication design for print and digital contexts.' },
  { title: 'Environmental', desc: 'Spatial identity and wayfinding systems.' },
];

const awards = [
  { year: '2024', title: 'D&AD Yellow Pencil — Brand Identity' },
  { year: '2024', title: 'Awwwards Site of the Year' },
  { year: '2023', title: 'ADC Gold Cube — Editorial Design' },
  { year: '2023', title: 'Cannes Lions Silver — Design' },
  { year: '2022', title: 'Red Dot Award — Communication Design' },
];

export default function About() {
  return (
    <div>
      {/* ─── INTRO ─── */}
      <section className="px-8 md:px-14 pt-16 md:pt-20 pb-16 md:pb-24">
        <motion.div
          className="grid md:grid-cols-12 gap-10 md:gap-16 items-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
        >
          {/* Portrait */}
          <motion.div
            className="md:col-span-5 relative"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <div className="overflow-hidden" style={{ aspectRatio: '3/4' }}>
              <motion.img
                src={PORTRAIT}
                alt="Studio portrait"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.8 }}
              />
            </div>
            {/* Floating caption */}
            <motion.div
              className="absolute -bottom-5 -right-4 md:-right-8 bg-[#1A1A1A] px-5 py-4 max-w-[180px]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
            >
              <p
                style={{ fontFamily: BODY }}
                className="text-[9px] tracking-[0.25em] text-[#F5F5DC]/50 uppercase block mb-1"
              >
                Based in
              </p>
              <p
                style={{ fontFamily: DISPLAY }}
                className="text-[#F5F5DC] text-sm italic"
              >
                London & Milan
              </p>
            </motion.div>
          </motion.div>

          {/* Bio text */}
          <motion.div
            className="md:col-span-7 pt-4 md:pt-12"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <span
              style={{ fontFamily: BODY }}
              className="text-[9px] tracking-[0.35em] text-[#1A1A1A]/35 uppercase block mb-6"
            >
              About
            </span>
            <h1
              style={{ fontFamily: DISPLAY }}
              className="text-[clamp(36px,5vw,64px)] text-[#1A1A1A] leading-[1.05] tracking-[-0.02em] mb-8"
            >
              Designing with
              <br />
              <em>intention</em> &<br />
              restraint.
            </h1>
            <div className="space-y-5">
              <p
                style={{ fontFamily: BODY }}
                className="text-[14px] leading-[1.9] text-[#1A1A1A]/60"
              >
                Luminous Minimalism Studio is an independent design practice founded by a
                multidisciplinary designer with over a decade of experience across brand
                identity, editorial, motion, and environmental design.
              </p>
              <p
                style={{ fontFamily: BODY }}
                className="text-[14px] leading-[1.9] text-[#1A1A1A]/60"
              >
                The studio operates at the intersection of precision and poetry — where every
                visual decision is intentional, every element earns its space, and where
                simplicity becomes the most powerful form of communication.
              </p>
              <p
                style={{ fontFamily: BODY }}
                className="text-[14px] leading-[1.9] text-[#1A1A1A]/60"
              >
                Working with cultural institutions, luxury brands, and forward-thinking
                startups worldwide, the studio creates identities that endure because
                they're rooted in genuine insight rather than aesthetic trend.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── PHILOSOPHY ─── */}
      <motion.section
        className="px-8 md:px-14 py-16 md:py-24"
        style={{ background: '#1A1A1A' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-3xl">
          <span
            style={{ fontFamily: BODY }}
            className="text-[9px] tracking-[0.35em] text-[#F5F5DC]/25 uppercase block mb-8"
          >
            Philosophy
          </span>
          <p
            style={{ fontFamily: DISPLAY }}
            className="text-[clamp(24px,3.8vw,50px)] text-[#F5F5DC] leading-[1.3] italic mb-8"
          >
            "Good design is invisible. It solves the problem so elegantly that you never
            notice the work — only the result."
          </p>
          <p
            style={{ fontFamily: BODY }}
            className="text-[13px] leading-[1.9] text-[#F5F5DC]/45 max-w-xl"
          >
            We believe the most powerful design speaks quietly but clearly. Restraint is not
            limitation — it is the ultimate sophistication. Every project begins with
            questions, not solutions.
          </p>
        </div>
      </motion.section>

      {/* ─── SERVICES ─── */}
      <section className="px-8 md:px-14 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <span
            style={{ fontFamily: BODY }}
            className="text-[9px] tracking-[0.35em] text-[#1A1A1A]/35 uppercase block mb-3"
          >
            What We Do
          </span>
          <h2
            style={{ fontFamily: DISPLAY }}
            className="text-[clamp(28px,4vw,52px)] text-[#1A1A1A] italic"
          >
            Services
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-0">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="py-8 pr-8"
              style={{ borderTop: '1px solid rgba(26,26,26,0.1)' }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.08 }}
            >
              <span
                style={{ fontFamily: BODY }}
                className="text-[9px] tracking-[0.25em] text-[#1A1A1A]/25 block mb-3"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3
                style={{ fontFamily: DISPLAY }}
                className="text-lg text-[#1A1A1A] mb-2"
              >
                {service.title}
              </h3>
              <p
                style={{ fontFamily: BODY }}
                className="text-[12px] leading-[1.75] text-[#1A1A1A]/45"
              >
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── AWARDS ─── */}
      <section
        className="px-8 md:px-14 py-16 md:py-24"
        style={{ borderTop: '1px solid rgba(26,26,26,0.08)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-10"
        >
          <span
            style={{ fontFamily: BODY }}
            className="text-[9px] tracking-[0.35em] text-[#1A1A1A]/35 uppercase"
          >
            Recognition
          </span>
        </motion.div>

        <div className="flex flex-col">
          {awards.map((award, i) => (
            <motion.div
              key={i}
              className="flex items-center justify-between py-5"
              style={{ borderBottom: '1px solid rgba(26,26,26,0.07)' }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
            >
              <p
                style={{ fontFamily: BODY }}
                className="text-[13px] text-[#1A1A1A]/65"
              >
                {award.title}
              </p>
              <span
                style={{ fontFamily: BODY }}
                className="text-[11px] text-[#1A1A1A]/30 ml-4 flex-shrink-0"
              >
                {award.year}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── STUDIO IMAGE + CTA ─── */}
      <section className="px-8 md:px-14 pb-24">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            className="overflow-hidden"
            style={{ aspectRatio: '4/3' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9 }}
          >
            <motion.img
              src={STUDIO}
              alt="Studio workspace"
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <h2
              style={{ fontFamily: DISPLAY }}
              className="text-[clamp(28px,4vw,52px)] text-[#1A1A1A] italic leading-[1.15] mb-6"
            >
              Let's create
              <br />
              something lasting.
            </h2>
            <p
              style={{ fontFamily: BODY }}
              className="text-[13px] leading-[1.85] text-[#1A1A1A]/55 mb-8"
            >
              We take on a limited number of projects each year to ensure every client
              receives our full creative attention. If you have a project in mind, we'd
              love to hear from you.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 group"
            >
              <span
                style={{
                  fontFamily: BODY,
                  background: '#1A1A1A',
                  color: '#F5F5DC',
                }}
                className="px-8 py-4 text-[11px] tracking-[0.25em] uppercase"
              >
                Start a Project
              </span>
              <motion.span
                className="text-[#1A1A1A]/40 group-hover:text-[#1A1A1A] transition-colors duration-300"
                whileHover={{ x: 3, y: -3 }}
              >
                <ArrowUpRight size={18} />
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
