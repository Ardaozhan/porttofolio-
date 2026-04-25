import { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data/projects';
import { ArrowUpRight } from 'lucide-react';

const DISPLAY = "'Playfair Display', Georgia, serif";
const BODY = "'Inter', system-ui, sans-serif";

const ALL_CATEGORIES = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

export default function Projects() {
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="px-8 md:px-14 pt-16 md:pt-20 pb-24 md:pb-32">
      {/* Page header */}
      <motion.div
        className="mb-12 md:mb-16"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <span
          style={{ fontFamily: BODY }}
          className="text-[9px] tracking-[0.35em] text-[#1A1A1A]/35 uppercase block mb-3"
        >
          Archive — 2020–2024
        </span>
        <h1
          style={{ fontFamily: DISPLAY }}
          className="text-[clamp(40px,7vw,96px)] text-[#1A1A1A] leading-[0.92] tracking-[-0.02em]"
        >
          Projects
        </h1>
      </motion.div>

      {/* Filter bar */}
      <motion.div
        className="flex flex-wrap gap-2 mb-12 md:mb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        {ALL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className="relative px-4 py-2 text-[10px] tracking-[0.2em] uppercase transition-all duration-300"
            style={{
              fontFamily: BODY,
              color: active === cat ? '#F5F5DC' : 'rgba(26,26,26,0.45)',
              background: active === cat ? '#1A1A1A' : 'transparent',
              border: '1px solid',
              borderColor: active === cat ? '#1A1A1A' : 'rgba(26,26,26,0.15)',
            }}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Divider */}
      <div className="mb-10 md:mb-12" style={{ height: '1px', background: 'rgba(26,26,26,0.1)' }} />

      {/* Project list — editorial table style */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Header row */}
          <div
            className="hidden md:grid grid-cols-12 gap-4 mb-6"
            style={{ fontFamily: BODY }}
          >
            <span className="col-span-1 text-[9px] tracking-[0.2em] text-[#1A1A1A]/30 uppercase">#</span>
            <span className="col-span-4 text-[9px] tracking-[0.2em] text-[#1A1A1A]/30 uppercase">Project</span>
            <span className="col-span-3 text-[9px] tracking-[0.2em] text-[#1A1A1A]/30 uppercase">Category</span>
            <span className="col-span-2 text-[9px] tracking-[0.2em] text-[#1A1A1A]/30 uppercase">Client</span>
            <span className="col-span-2 text-[9px] tracking-[0.2em] text-[#1A1A1A]/30 uppercase text-right">Year</span>
          </div>

          {/* Project rows */}
          <div className="flex flex-col">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
              >
                <Link
                  to={`/projects/${project.id}`}
                  className="group block py-5 md:py-6"
                  style={{ borderBottom: '1px solid rgba(26,26,26,0.08)' }}
                >
                  <div className="md:grid md:grid-cols-12 md:gap-4 md:items-center flex flex-col gap-3">
                    {/* Number */}
                    <span
                      className="hidden md:block col-span-1 text-[10px] text-[#1A1A1A]/25"
                      style={{ fontFamily: BODY }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    {/* Title + image on hover */}
                    <div className="col-span-4 flex items-center gap-4">
                      {/* Hover image thumbnail */}
                      <div className="hidden md:block w-14 h-10 overflow-hidden flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <img
                          src={project.coverImage}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3
                          className="text-[#1A1A1A] text-xl md:text-2xl group-hover:translate-x-1 transition-transform duration-300"
                          style={{ fontFamily: DISPLAY }}
                        >
                          {project.title}
                        </h3>
                        <p
                          className="text-[10px] tracking-wider text-[#1A1A1A]/40 uppercase mt-0.5 md:hidden"
                          style={{ fontFamily: BODY }}
                        >
                          {project.category} — {project.year}
                        </p>
                      </div>
                    </div>

                    {/* Category */}
                    <span
                      className="hidden md:block col-span-3 text-[11px] tracking-[0.1em] text-[#1A1A1A]/45 uppercase"
                      style={{ fontFamily: BODY }}
                    >
                      {project.category}
                    </span>

                    {/* Client */}
                    <span
                      className="hidden md:block col-span-2 text-[11px] text-[#1A1A1A]/45"
                      style={{ fontFamily: BODY }}
                    >
                      {project.client}
                    </span>

                    {/* Year + arrow */}
                    <div className="hidden md:flex col-span-2 items-center justify-end gap-3">
                      <span
                        className="text-[11px] text-[#1A1A1A]/45"
                        style={{ fontFamily: BODY }}
                      >
                        {project.year}
                      </span>
                      <motion.span
                        className="text-[#1A1A1A]/25 group-hover:text-[#1A1A1A] transition-colors duration-300"
                        whileHover={{ x: 2, y: -2 }}
                      >
                        <ArrowUpRight size={15} />
                      </motion.span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Total count */}
      <motion.p
        className="mt-8 text-[9px] tracking-[0.25em] text-[#1A1A1A]/25 uppercase"
        style={{ fontFamily: BODY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {filtered.length} Project{filtered.length !== 1 ? 's' : ''}
      </motion.p>
    </div>
  );
}
