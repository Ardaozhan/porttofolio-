import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { projects } from '../data/projects';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

const DISPLAY = "'Playfair Display', Georgia, serif";
const BODY = "'Inter', system-ui, sans-serif";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const projectIndex = projects.findIndex((p) => p.id === id);
  const nextProject = projects[(projectIndex + 1) % projects.length];

  if (!project) {
    return (
      <div className="px-8 md:px-14 pt-20 min-h-screen flex items-center">
        <div>
          <p style={{ fontFamily: BODY }} className="text-[#1A1A1A]/40 text-sm tracking-wider">
            Project not found
          </p>
          <Link to="/projects" className="mt-4 inline-flex items-center gap-2 text-[#1A1A1A]">
            <ArrowLeft size={14} />
            <span style={{ fontFamily: BODY }} className="text-[11px] tracking-[0.2em] uppercase">
              Back to Projects
            </span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* ─── HERO IMAGE ─── */}
      <motion.div
        className="relative overflow-hidden"
        style={{ height: '65vh', minHeight: 360 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9 }}
      >
        <motion.img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(26,26,26,0.1) 0%, rgba(26,26,26,0.55) 100%)',
          }}
        />
        {/* Back link */}
        <Link
          to="/projects"
          className="absolute top-6 left-6 md:top-8 md:left-10 flex items-center gap-2 text-[#F5F5DC]/70 hover:text-[#F5F5DC] transition-colors duration-300"
        >
          <ArrowLeft size={14} />
          <span style={{ fontFamily: BODY }} className="text-[10px] tracking-[0.25em] uppercase">
            Projects
          </span>
        </Link>
        {/* Title overlay */}
        <div className="absolute bottom-8 left-8 md:bottom-12 md:left-10 right-8">
          <motion.p
            style={{ fontFamily: BODY }}
            className="text-[10px] tracking-[0.3em] text-[#F5F5DC]/50 uppercase mb-2"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            {project.category} — {project.year}
          </motion.p>
          <motion.h1
            style={{ fontFamily: DISPLAY }}
            className="text-[#F5F5DC] text-[clamp(36px,6vw,84px)] leading-[0.95] tracking-[-0.02em]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {project.title}
          </motion.h1>
        </div>
      </motion.div>

      {/* ─── PROJECT META BAR ─── */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-6 px-8 md:px-14 py-10 md:py-12"
        style={{ borderBottom: '1px solid rgba(26,26,26,0.1)' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {[
          { label: 'Client', value: project.client },
          { label: 'Role', value: project.role },
          { label: 'Category', value: project.category },
          { label: 'Year', value: project.year },
        ].map((item) => (
          <div key={item.label}>
            <p
              style={{ fontFamily: BODY }}
              className="text-[9px] tracking-[0.25em] text-[#1A1A1A]/35 uppercase mb-1"
            >
              {item.label}
            </p>
            <p
              style={{ fontFamily: BODY }}
              className="text-[13px] text-[#1A1A1A]/70"
            >
              {item.value}
            </p>
          </div>
        ))}
      </motion.div>

      {/* ─── CONTENT ─── */}
      <div className="px-8 md:px-14 py-14 md:py-20 grid md:grid-cols-12 gap-10 md:gap-16">
        {/* Description */}
        <motion.div
          className="md:col-span-7"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            style={{ fontFamily: BODY }}
            className="text-[9px] tracking-[0.3em] text-[#1A1A1A]/35 uppercase block mb-5"
          >
            Overview
          </span>
          <p
            style={{ fontFamily: DISPLAY }}
            className="text-[clamp(18px,2.4vw,28px)] text-[#1A1A1A] leading-[1.45] italic"
          >
            {project.description}
          </p>
        </motion.div>

        {/* Tags */}
        <motion.div
          className="md:col-span-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          <span
            style={{ fontFamily: BODY }}
            className="text-[9px] tracking-[0.3em] text-[#1A1A1A]/35 uppercase block mb-5"
          >
            Scope
          </span>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: BODY,
                  border: '1px solid rgba(26,26,26,0.15)',
                }}
                className="px-4 py-2 text-[10px] tracking-[0.15em] text-[#1A1A1A]/55 uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ─── CHALLENGE & SOLUTION ─── */}
      <motion.div
        className="px-8 md:px-14 pb-16 md:pb-20 grid md:grid-cols-2 gap-10 md:gap-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {[
          { label: 'Challenge', text: project.challenge },
          { label: 'Solution', text: project.solution },
        ].map((item) => (
          <div key={item.label}>
            <span
              style={{ fontFamily: BODY }}
              className="text-[9px] tracking-[0.3em] text-[#1A1A1A]/35 uppercase block mb-4"
            >
              {item.label}
            </span>
            <p
              style={{ fontFamily: BODY }}
              className="text-[14px] leading-[1.85] text-[#1A1A1A]/65"
            >
              {item.text}
            </p>
          </div>
        ))}
      </motion.div>

      {/* ─── GALLERY ─── */}
      <div className="px-8 md:px-14 pb-16 md:pb-24">
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {project.galleryImages.map((img, i) => (
            <motion.div
              key={i}
              className="overflow-hidden"
              style={{ aspectRatio: i === 0 ? '4/3' : '3/4' }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
            >
              <motion.img
                src={img}
                alt={`${project.title} gallery ${i + 1}`}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.7 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ─── NEXT PROJECT ─── */}
      <motion.div
        style={{ borderTop: '1px solid rgba(26,26,26,0.1)' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8 }}
      >
        <Link
          to={`/projects/${nextProject.id}`}
          className="group flex items-center justify-between px-8 md:px-14 py-10 md:py-14 hover:bg-[#1A1A1A]/[0.025] transition-colors duration-500"
        >
          <div>
            <span
              style={{ fontFamily: BODY }}
              className="text-[9px] tracking-[0.3em] text-[#1A1A1A]/30 uppercase block mb-2"
            >
              Next Project
            </span>
            <h3
              style={{ fontFamily: DISPLAY }}
              className="text-[#1A1A1A] text-[clamp(24px,4vw,52px)] italic"
            >
              {nextProject.title}
            </h3>
            <p
              style={{ fontFamily: BODY }}
              className="text-[11px] tracking-wider text-[#1A1A1A]/40 uppercase mt-1"
            >
              {nextProject.category}
            </p>
          </div>
          <motion.div
            className="w-12 h-12 md:w-16 md:h-16 border border-[#1A1A1A]/20 rounded-full flex items-center justify-center text-[#1A1A1A]/40 group-hover:border-[#1A1A1A] group-hover:text-[#1A1A1A] transition-all duration-400"
            whileHover={{ scale: 1.1 }}
          >
            <ArrowUpRight size={18} />
          </motion.div>
        </Link>
      </motion.div>
    </div>
  );
}
