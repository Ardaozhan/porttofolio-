import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const DISPLAY = "'Playfair Display', Georgia, serif";
const BODY = "'Inter', system-ui, sans-serif";

const inputStyle = {
  fontFamily: BODY,
  background: 'transparent',
  border: 'none',
  borderBottom: '1px solid rgba(26,26,26,0.18)',
  outline: 'none',
  width: '100%',
  padding: '14px 0',
  fontSize: '14px',
  color: '#1A1A1A',
  transition: 'border-color 0.3s',
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' });
  const [sent, setSent] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission
    setTimeout(() => setSent(true), 400);
  };

  return (
    <div className="px-8 md:px-14 pt-16 md:pt-20 pb-24 md:pb-32">
      {/* Page header */}
      <motion.div
        className="mb-16 md:mb-24"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <span
          style={{ fontFamily: BODY }}
          className="text-[9px] tracking-[0.35em] text-[#1A1A1A]/35 uppercase block mb-3"
        >
          Get In Touch
        </span>
        <h1
          style={{ fontFamily: DISPLAY }}
          className="text-[clamp(40px,7vw,96px)] text-[#1A1A1A] leading-[0.92] tracking-[-0.02em]"
        >
          Contact
        </h1>
      </motion.div>

      <div className="grid md:grid-cols-12 gap-16 md:gap-20">
        {/* Form */}
        <motion.div
          className="md:col-span-7"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          {sent ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="py-20"
            >
              <p
                style={{ fontFamily: BODY }}
                className="text-[9px] tracking-[0.35em] text-[#1A1A1A]/35 uppercase block mb-5"
              >
                Message Sent
              </p>
              <h2
                style={{ fontFamily: DISPLAY }}
                className="text-[clamp(24px,4vw,52px)] text-[#1A1A1A] italic leading-[1.2] mb-5"
              >
                Thank you,
                <br />
                we'll be in touch.
              </h2>
              <p
                style={{ fontFamily: BODY }}
                className="text-[13px] leading-[1.85] text-[#1A1A1A]/50"
              >
                We typically respond within 1–2 business days. In the meantime,
                feel free to explore our work.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    style={{ fontFamily: BODY }}
                    className="block text-[9px] tracking-[0.25em] text-[#1A1A1A]/40 uppercase mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Your name"
                    style={{
                      ...inputStyle,
                      borderBottomColor:
                        focusedField === 'name' ? '#1A1A1A' : 'rgba(26,26,26,0.18)',
                    }}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    style={{ fontFamily: BODY }}
                    className="block text-[9px] tracking-[0.25em] text-[#1A1A1A]/40 uppercase mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="your@email.com"
                    style={{
                      ...inputStyle,
                      borderBottomColor:
                        focusedField === 'email' ? '#1A1A1A' : 'rgba(26,26,26,0.18)',
                    }}
                  />
                </div>
              </div>

              {/* Project type */}
              <div>
                <label
                  htmlFor="project"
                  style={{ fontFamily: BODY }}
                  className="block text-[9px] tracking-[0.25em] text-[#1A1A1A]/40 uppercase mb-2"
                >
                  Project Type
                </label>
                <select
                  id="project"
                  name="project"
                  value={form.project}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('project')}
                  onBlur={() => setFocusedField(null)}
                  style={{
                    ...inputStyle,
                    appearance: 'none',
                    borderBottomColor:
                      focusedField === 'project' ? '#1A1A1A' : 'rgba(26,26,26,0.18)',
                    color: form.project ? '#1A1A1A' : 'rgba(26,26,26,0.35)',
                  }}
                >
                  <option value="" disabled>Select a service</option>
                  <option value="brand">Brand Identity</option>
                  <option value="editorial">Editorial Design</option>
                  <option value="motion">Motion Design</option>
                  <option value="environmental">Environmental Design</option>
                  <option value="art-direction">Art Direction</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  style={{ fontFamily: BODY }}
                  className="block text-[9px] tracking-[0.25em] text-[#1A1A1A]/40 uppercase mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Tell us about your project..."
                  rows={5}
                  style={{
                    ...inputStyle,
                    resize: 'none',
                    borderBottom: 'none',
                    border: `1px solid ${focusedField === 'message' ? '#1A1A1A' : 'rgba(26,26,26,0.18)'}`,
                    padding: '14px',
                  }}
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                className="flex items-center gap-4 group"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                <span
                  style={{
                    fontFamily: BODY,
                    background: '#1A1A1A',
                    color: '#F5F5DC',
                  }}
                  className="px-10 py-4 text-[11px] tracking-[0.3em] uppercase"
                >
                  Send Message
                </span>
                <span className="text-[#1A1A1A]/30 group-hover:text-[#1A1A1A] transition-colors duration-300">
                  <ArrowUpRight size={16} />
                </span>
              </motion.button>
            </form>
          )}
        </motion.div>

        {/* Info column */}
        <motion.div
          className="md:col-span-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        >
          <div className="space-y-10">
            {/* Studio info */}
            {[
              {
                label: 'Email',
                value: 'hello@luminous-studio.com',
                href: 'mailto:hello@luminous-studio.com',
              },
              {
                label: 'New Business',
                value: 'projects@luminous-studio.com',
                href: 'mailto:projects@luminous-studio.com',
              },
              {
                label: 'London Studio',
                value: '14 Redchurch Street\nShoreditch, E2 7DD',
              },
              {
                label: 'Milan Studio',
                value: 'Via Tortona 22\nMilano, 20144',
              },
            ].map((item) => (
              <div key={item.label}>
                <span
                  style={{ fontFamily: BODY }}
                  className="text-[9px] tracking-[0.3em] text-[#1A1A1A]/30 uppercase block mb-2"
                >
                  {item.label}
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    style={{ fontFamily: BODY }}
                    className="text-[13px] text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors duration-300 block"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p
                    style={{ fontFamily: BODY, whiteSpace: 'pre-line' }}
                    className="text-[13px] text-[#1A1A1A]/60 leading-[1.7]"
                  >
                    {item.value}
                  </p>
                )}
              </div>
            ))}

            {/* Divider */}
            <div style={{ height: '1px', background: 'rgba(26,26,26,0.08)' }} />

            {/* Social */}
            <div>
              <span
                style={{ fontFamily: BODY }}
                className="text-[9px] tracking-[0.3em] text-[#1A1A1A]/30 uppercase block mb-4"
              >
                Follow
              </span>
              <div className="flex flex-col gap-2">
                {['Instagram', 'Behance', 'LinkedIn', 'Are.na'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="inline-flex items-center gap-1 text-[12px] text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors duration-300 group w-fit"
                    style={{ fontFamily: BODY }}
                  >
                    {social}
                    <motion.span
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      whileHover={{ x: 2, y: -2 }}
                    >
                      <ArrowUpRight size={12} />
                    </motion.span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <motion.div
              className="p-6"
              style={{ background: '#1A1A1A' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                <span
                  style={{ fontFamily: BODY }}
                  className="text-[9px] tracking-[0.25em] text-[#F5F5DC]/50 uppercase"
                >
                  Available for projects
                </span>
              </div>
              <p
                style={{ fontFamily: DISPLAY }}
                className="text-[#F5F5DC] text-sm italic"
              >
                Currently booking for Q2 2025
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
