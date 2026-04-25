import { useRef, useCallback } from 'react';
import { Link } from 'react-router';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { projects } from '../data/projects';
import { ArrowUpRight } from 'lucide-react';

const DISPLAY = "'Playfair Display', Georgia, serif";
const BODY = "'Inter', system-ui, sans-serif";

const featuredProjects = projects.slice(0, 3);

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
      className={index === 0 ? 'md:col-span-2 md:row-span-2' : ''}
    >
      <Link to={`/projects/${project.id}`} className="group block relative overflow-hidden">
        <div
          className="overflow-hidden"
          style={{
            aspectRatio: index === 0 ? '16/10' : '4/3',
            background: '#E8E8DC',
          }}
        >
          <motion.img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-[#1A1A1A]/70 flex items-end p-6 md:p-8"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div>
              <p
                className="text-[10px] tracking-[0.3em] text-[#F5F5DC]/60 uppercase mb-2"
                style={{ fontFamily: BODY }}
              >
                {project.category} — {project.year}
              </p>
              <h3
                className="text-[#F5F5DC] text-2xl md:text-3xl"
                style={{ fontFamily: DISPLAY }}
              >
                {project.title}
              </h3>
              <p
                className="text-[#F5F5DC]/60 text-sm mt-1"
                style={{ fontFamily: BODY }}
              >
                {project.subtitle}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Card footer */}
        <div className="flex items-center justify-between pt-4">
          <div>
            <span
              className="text-[10px] tracking-[0.2em] text-[#1A1A1A]/40 uppercase block mb-0.5"
              style={{ fontFamily: BODY }}
            >
              {project.category}
            </span>
            <h3
              className="text-[#1A1A1A] text-xl"
              style={{ fontFamily: DISPLAY }}
            >
              {project.title}
            </h3>
          </div>
          <motion.div
            whileHover={{ x: 3, y: -3 }}
            transition={{ duration: 0.2 }}
            className="text-[#1A1A1A]/30 group-hover:text-[#1A1A1A] transition-colors duration-300"
          >
            <ArrowUpRight size={18} />
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  const mouseXNorm = useMotionValue(0);
  const mouseYNorm = useMotionValue(0);

  const l1x = useSpring(useTransform(mouseXNorm, [-1, 1], [-22, 22]), { stiffness: 55, damping: 22 });
  const l1y = useSpring(useTransform(mouseYNorm, [-1, 1], [-10, 10]), { stiffness: 55, damping: 22 });

  const l2x = useSpring(useTransform(mouseXNorm, [-1, 1], [14, -14]), { stiffness: 90, damping: 26 });
  const l2y = useSpring(useTransform(mouseYNorm, [-1, 1], [7, -7]), { stiffness: 90, damping: 26 });

  const l3x = useSpring(useTransform(mouseXNorm, [-1, 1], [-35, 35]), { stiffness: 130, damping: 20 });
  const l3y = useSpring(useTransform(mouseYNorm, [-1, 1], [-16, 16]), { stiffness: 130, damping: 20 });

  const bgNumX = useSpring(useTransform(mouseXNorm, [-1, 1], [20, -20]), { stiffness: 30, damping: 18 });
  const bgNumY = useSpring(useTransform(mouseYNorm, [-1, 1], [10, -10]), { stiffness: 30, damping: 18 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      mouseXNorm.set(x);
      mouseYNorm.set(y);
    },
    [mouseXNorm, mouseYNorm]
  );

  const handleMouseLeave = useCallback(() => {
    mouseXNorm.set(0);
    mouseYNorm.set(0);
  }, [mouseXNorm, mouseYNorm]);

  return (
    <div>
      {/* ─── HERO ─── */}
      <section
        ref={heroRef}
        className="relative flex items-center justify-center overflow-hidden select-none"
        style={{ height: '100svh', minHeight: 520 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Background large numeral */}
        <motion.span
          style={{ x: bgNumX, y: bgNumY, fontFamily: DISPLAY }}
          className="absolute right-[8%] top-[10%] text-[clamp(160px,25vw,320px)] text-[#1A1A1A] leading-none select-none pointer-events-none"
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.04 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          I
        </motion.span>

        {/* Horizontal line left */}
        <motion.div
          className="absolute left-0 top-1/2 h-[1px] bg-[#1A1A1A]/15"
          initial={{ width: 0 }}
          animate={{ width: '16%' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
        />
        {/* Horizontal line right */}
        <motion.div
          className="absolute right-0 top-1/2 h-[1px] bg-[#1A1A1A]/15"
          initial={{ width: 0 }}
          animate={{ width: '10%' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.0 }}
        />

        {/* Hero text stack */}
        <div className="relative flex flex-col items-center text-center px-6">
          {/* Eyebrow */}
          <motion.p
            style={{ fontFamily: BODY }}
            className="text-[10px] tracking-[0.4em] text-[#1A1A1A]/35 uppercase mb-6 md:mb-8"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Portfolio — 2024
          </motion.p>

          {/* LUMINOUS */}
          <motion.h1
            style={{ x: l1x, y: l1y, fontFamily: DISPLAY }}
            className="text-[clamp(56px,11vw,160px)] text-[#1A1A1A] leading-[0.9] tracking-[-0.03em]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
          >
            Luminous
          </motion.h1>

          {/* MINIMALISM row */}
          <motion.div
            style={{ x: l2x, y: l2y }}
            className="flex items-center gap-3 md:gap-5 mt-2 md:mt-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          >
            <span className="text-[#1A1A1A]/20 text-xs">◆</span>
            <span
              style={{ fontFamily: BODY }}
              className="text-[clamp(12px,2.2vw,28px)] tracking-[0.45em] text-[#1A1A1A]/55 uppercase"
            >
              Minimalism
            </span>
            <span className="text-[#1A1A1A]/20 text-xs">◆</span>
          </motion.div>

          {/* STUDIO */}
          <motion.p
            style={{ x: l3x, y: l3y, fontFamily: BODY }}
            className="text-[clamp(9px,1.2vw,14px)] tracking-[0.7em] text-[#1A1A1A]/30 uppercase mt-4 md:mt-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.65 }}
          >
            Studio
          </motion.p>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span
            style={{ fontFamily: BODY }}
            className="text-[9px] tracking-[0.35em] text-[#1A1A1A]/30 uppercase"
          >
            Scroll
          </span>
          <motion.div
            className="w-[1px] bg-gradient-to-b from-[#1A1A1A]/30 to-transparent"
            animate={{ height: [0, 48, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
        </motion.div>
      </section>

      {/* ─── SELECTED WORKS ─── */}
      <section className="px-8 md:px-14 pb-24 md:pb-32">
        {/* Section header */}
        <motion.div
          className="flex items-end justify-between mb-12 md:mb-16 pt-2"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span
              style={{ fontFamily: BODY }}
              className="text-[9px] tracking-[0.3em] text-[#1A1A1A]/35 uppercase block mb-2"
            >
              Selected Works
            </span>
            <h2
              style={{ fontFamily: DISPLAY }}
              className="text-[clamp(28px,4vw,52px)] text-[#1A1A1A] italic"
            >
              Featured Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="hidden md:flex items-center gap-2 text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors duration-300 group"
          >
            <span style={{ fontFamily: BODY }} className="text-[11px] tracking-[0.2em] uppercase">
              View All
            </span>
            <motion.span whileHover={{ x: 3, y: -3 }} transition={{ duration: 0.2 }}>
              <ArrowUpRight size={14} />
            </motion.span>
          </Link>
        </motion.div>

        {/* Projects grid — broken layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Mobile view all */}
        <motion.div
          className="mt-12 md:hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link
            to="/projects"
            className="flex items-center gap-2 text-[#1A1A1A]/50"
          >
            <span style={{ fontFamily: BODY }} className="text-[11px] tracking-[0.2em] uppercase">
              View All Projects
            </span>
            <ArrowUpRight size={14} />
          </Link>
        </motion.div>
      </section>

      {/* ─── PHILOSOPHY STRIP ─── */}
      <motion.section
        className="px-8 md:px-14 py-20 md:py-28"
        style={{ borderTop: '1px solid rgba(26,26,26,0.08)' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.2 }}
      >
        <div className="max-w-2xl">
          <p
            style={{ fontFamily: BODY }}
            className="text-[9px] tracking-[0.3em] text-[#1A1A1A]/35 uppercase mb-6"
          >
            Design Philosophy
          </p>
          <blockquote
            style={{ fontFamily: DISPLAY }}
            className="text-[clamp(22px,3.5vw,44px)] text-[#1A1A1A] leading-[1.25] italic"
          >
            "Simplicity is the ultimate sophistication — every element must earn its place."
          </blockquote>
          <div className="mt-8">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors duration-300"
            >
              <span style={{ fontFamily: BODY }} className="text-[11px] tracking-[0.2em] uppercase">
                About the Studio
              </span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
