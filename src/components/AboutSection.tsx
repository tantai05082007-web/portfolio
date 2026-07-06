import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { Magnet } from './Magnet';

export const AboutSection: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs to avoid abrupt jumps
  const springX = useSpring(mouseX, { damping: 50, stiffness: 150 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 150 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Coordinates normalized relative to center (-0.5 to 0.5)
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Map mouse offsets to different displacements for each 3D image
  const microchipX = useTransform(springX, [-0.5, 0.5], [-35, 35]);
  const microchipY = useTransform(springY, [-0.5, 0.5], [-35, 35]);

  const brainX = useTransform(springX, [-0.5, 0.5], [-45, 45]);
  const brainY = useTransform(springY, [-0.5, 0.5], [45, -45]); // Inverse Y for asymmetry

  const nodeX = useTransform(springX, [-0.5, 0.5], [40, -40]); // Inverse X
  const nodeY = useTransform(springY, [-0.5, 0.5], [-40, 40]);

  const cloudX = useTransform(springX, [-0.5, 0.5], [50, -50]);
  const cloudY = useTransform(springY, [-0.5, 0.5], [50, -50]);

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-5 sm:px-8 md:px-10 py-20 bg-darkBg text-textGray overflow-hidden w-full select-none"
    >
      {/* Decorative 3D Images */}
      {/* Top-left CPU Microchip */}
      <motion.div
        initial={{ opacity: 0, x: -100, y: -50 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10 pointer-events-none select-none"
      >
        <motion.div style={{ x: microchipX, y: microchipY }}>
          <motion.img
            src={`${import.meta.env.BASE_URL}about_microchip.png`}
            alt="CPU Microchip"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
            animate={{
              y: [0, -15, 0],
              rotate: [0, 4, -4, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </motion.div>

      {/* Bottom-left AI Brain */}
      <motion.div
        initial={{ opacity: 0, x: -100, y: 50 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10 pointer-events-none select-none"
      >
        <motion.div style={{ x: brainX, y: brainY }}>
          <motion.img
            src={`${import.meta.env.BASE_URL}about_brain.png`}
            alt="AI Brain"
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain"
            animate={{
              y: [0, 12, 0],
              rotate: [0, -5, 5, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </motion.div>

      {/* Top-right Tech Network Node */}
      <motion.div
        initial={{ opacity: 0, x: 100, y: -50 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10 pointer-events-none select-none"
      >
        <motion.div style={{ x: nodeX, y: nodeY }}>
          <motion.img
            src={`${import.meta.env.BASE_URL}about_node.png`}
            alt="Tech Network Node"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
            animate={{
              y: [0, -18, 0],
              rotate: [0, -4, 4, 0],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </motion.div>

      {/* Bottom-right Cloud Tech Database */}
      <motion.div
        initial={{ opacity: 0, x: 100, y: 50 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10 pointer-events-none select-none"
      >
        <motion.div style={{ x: cloudX, y: cloudY }}>
          <motion.img
            src={`${import.meta.env.BASE_URL}about_cloud.png`}
            alt="Cloud Database"
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain"
            animate={{
              y: [0, 15, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 6.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </motion.div>

      {/* Main Content Column */}
      <div className="flex flex-col items-center justify-center max-w-4xl z-20 w-full">
        {/* Heading */}
        <FadeIn delay={0} y={40} duration={0.8} className="mb-10 sm:mb-14 md:mb-16">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Giới thiệu
          </h2>
        </FadeIn>

        {/* Paragraph */}
        <AnimatedText
          text="Mình là Trần Tấn Tài, sinh viên Kỹ thuật máy tính tại UET - ĐHQGHN. Mình đam mê thiết kế vi mạch, lập trình nhúng và ứng dụng AI. Ngoài học tập, mình yêu thích đọc sách, đá bóng và hoạt động tình nguyện. Portfolio này ghi lại hành trình học tập và ứng dụng công nghệ số có trách nhiệm của mình!"
          className="text-textGray font-medium leading-relaxed max-w-[580px] mb-16 sm:mb-20 md:mb-24 px-4 text-center select-none"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        />

        {/* Button */}
        <FadeIn delay={0} y={20} duration={0.8}>
          <Magnet strength={3} padding={80}>
            <ContactButton
              label="Xem Bài Tập"
              onClick={() => {
                const element = document.getElementById('services');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
};
