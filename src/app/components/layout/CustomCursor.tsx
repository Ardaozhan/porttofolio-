import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function CustomCursor() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotX = useSpring(mouseX, { stiffness: 700, damping: 40 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 40 });

  const ringX = useSpring(mouseX, { stiffness: 130, damping: 22 });
  const ringY = useSpring(mouseY, { stiffness: 130, damping: 22 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as Element;
      setIsHovering(!!target.closest('a, button, [data-cursor-hover]'));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{ width: isHovering ? 8 : 6, height: isHovering ? 8 : 6 }}
          transition={{ duration: 0.2 }}
          className="rounded-full bg-[#1A1A1A]"
        />
      </motion.div>

      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{
            width: isHovering ? 52 : 32,
            height: isHovering ? 52 : 32,
            borderColor: isHovering ? 'rgba(26,26,26,0.8)' : 'rgba(26,26,26,0.35)',
          }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="rounded-full border"
          style={{ width: 32, height: 32 }}
        />
      </motion.div>
    </>
  );
}
