import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from './FadeIn';

const servicesData = [
  {
    num: '01',
    name: 'Quản lý dữ liệu số',
    desc: 'Tổ chức và lưu trữ tập tin học tập khoa học, áp dụng quy tắc đặt tên chuyên nghiệp tối ưu hóa hiệu suất làm việc.',
  },
  {
    num: '02',
    name: 'Khai thác thông tin',
    desc: 'Khai thác hiệu quả nguồn học thuật số chuyên sâu bằng cách áp dụng thành thạo các toán tử tìm kiếm nâng cao.',
  },
  {
    num: '03',
    name: 'Kỹ thuật Prompt AI',
    desc: 'Ứng dụng kỹ thuật Prompt Engineering nâng cao (gán vai trò, bối cảnh, giới hạn) để tóm tắt và phân tích nghiên cứu.',
  },
  {
    num: '04',
    name: 'Hợp tác trực tuyến',
    desc: 'Lập kế hoạch dự án, phân công công việc và phối hợp nhóm trực tuyến thông qua các công cụ quản lý dự án số.',
  },
  {
    num: '05',
    name: 'Sáng tạo nội dung',
    desc: 'Ứng dụng AI tạo sinh (Generative AI) để phác thảo sơ đồ, viết bài giải thích và minh họa kiến trúc vi xử lý.',
  },
  {
    num: '06',
    name: 'Đạo đức & An toàn AI',
    desc: 'Áp dụng bộ quy tắc liêm chính học thuật cá nhân và bảo mật dữ liệu khi sử dụng trí tuệ nhân tạo trong học thuật.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-20 w-full select-none"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Heading */}
        <h2
          className="font-black uppercase text-center text-[#0C0C0C] mb-16 sm:mb-20 md:mb-28 leading-none"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Kỹ năng số
        </h2>

        {/* Services List */}
        <div className="w-full flex flex-col">
          {servicesData.map((service, index) => (
            <ServiceRow key={service.num} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceRow: React.FC<{ service: typeof servicesData[0]; index: number }> = ({ service, index }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rowRef.current) return;
    const rect = rowRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={rowRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full overflow-hidden group py-8 sm:py-10 md:py-12"
    >
      {/* Top Border Line drawing in view */}
      <motion.div
        initial={{ width: '0%' }}
        whileInView={{ width: '100%' }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-0 h-[1px] bg-[rgba(12,12,12,0.15)]"
      />

      {/* Bottom Border Line drawing in view (for the last item) */}
      {index === servicesData.length - 1 && (
        <motion.div
          initial={{ width: '0%' }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="absolute bottom-0 left-0 h-[1px] bg-[rgba(12,12,12,0.15)]"
        />
      )}

      {/* Spotlight Circle */}
      {isHovered && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px]"
          style={{
            left: `${coords.x}px`,
            top: `${coords.y}px`,
            width: '250px',
            height: '250px',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, rgba(59, 130, 246, 0.05) 50%, transparent 100%)',
          }}
        />
      )}

      {/* FadeIn Content Container */}
      <FadeIn
        delay={0}
        y={20}
        duration={0.6}
        className="flex gap-6 sm:gap-10 md:gap-16 items-center text-left relative z-10 w-full"
      >
        {/* Number - cycles / bounces on hover */}
        <motion.span
          className="font-black text-[#0C0C0C] leading-none shrink-0 transition-all duration-300 group-hover:scale-[1.03] group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#A855F7] group-hover:to-[#FF007A]"
          style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
          animate={isHovered ? { rotate: [0, -2, 2, 0] } : {}}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {service.num}
        </motion.span>

        {/* Name + Description stacked */}
        <div className="flex flex-col gap-2 transition-transform duration-300 group-hover:translate-x-4">
          <h3
            className="font-medium uppercase text-[#0C0C0C] transition-colors duration-200 group-hover:text-[#A855F7]"
            style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
          >
            {service.name}
          </h3>
          <p
            className="font-light leading-relaxed max-w-2xl opacity-60 text-[#0C0C0C] transition-opacity duration-200 group-hover:opacity-85"
            style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
          >
            {service.desc}
          </p>
        </div>
      </FadeIn>
    </div>
  );
};
