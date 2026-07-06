import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LiveProjectButton } from './LiveProjectButton';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';

interface Project {
  num: string;
  category: string;
  title: string;
  goal: string;
  process: string;
  result: string;
  img1: string;
  img2: string;
  img3: string;
  link?: string;
}

const projectsData: Project[] = [
  {
    num: '01',
    category: 'Bài tập 1 - Chương 1.4',
    title: 'Quản lý tệp và thư mục',
    goal: 'Thiết lập cấu trúc thư mục tối ưu và quy tắc đặt tên khoa học để lưu trữ các tài liệu học tập tại UET.',
    process: 'Phân tích môn học, tạo các thư mục phân cấp rõ ràng (ví dụ: UET_25020785_TranTanTai/Digital_Tech/Assignments/Lab1_FolderManagement). Áp dụng quy tắc đặt tên không dấu, sử dụng dấu gạch dưới và viết hoa chữ cái đầu.',
    result: 'Cấu trúc thư mục tối ưu giúp tiết kiệm 30% thời gian tìm kiếm tài liệu. Đính kèm sơ đồ tổ chức thư mục chi tiết.',
    img1: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=600&q=80',
    img2: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=600&q=80',
    img3: 'https://images.unsplash.com/photo-1591453089816-0fbb971b454c?w=800&q=80',
    link: 'https://drive.google.com/file/d/1oAqKTCjkLuriaIwSCbUSONtBrXE_ALat/view?usp=drive_link',
  },
  {
    num: '02',
    category: 'Bài tập 2 - Chương 2.4',
    title: 'Đánh giá nguồn thông tin',
    goal: 'Phân tích và đánh giá chuyên sâu ứng dụng của Trí tuệ nhân tạo (AI) tạo sinh trong việc hỗ trợ học tập và lập trình cơ bản.',
    process: 'Xây dựng từ khóa học thuật ("ChatGPT giải thích kiểu dữ liệu struct", "Generative AI programming basics") và toán tử loại trừ (-class). Thu thập đa nền tảng qua thư viện VNU-LIC, Google Scholar, IEEE, Springer.',
    result: 'Thu thập 12 tài liệu học thuật chất lượng (6 bài báo khoa học, 2 sách chuyên khảo, v.v.). Tiến hành đánh giá độ tin cậy nghiêm ngặt theo thang đo tiêu chí CRAAP đạt từ 3/5 đến 5/5.',
    img1: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80',
    img2: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80',
    img3: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&q=80',
    link: 'https://drive.google.com/file/d/10XSdwCOWQ4j3ynlzwWPMRsXUYRjwbw2S/view?usp=drive_link',
  },
  {
    num: '03',
    category: 'Bài tập 3 - Chương 3.4',
    title: 'Kỹ thuật viết Prompt hiệu quả',
    goal: 'Ứng dụng mô hình Gemini làm "Trợ giảng cá nhân" hỗ trợ tự học lý thuyết, thực hành gỡ lỗi (debug) kiểu dữ liệu struct trong C++.',
    process: 'Xây dựng và đối chiếu 3 phiên bản Prompt (Cơ bản, Cải tiến, Nâng cao) thực hiện 3 tác vụ: Giải thích ẩn dụ (thẻ sinh viên), gỡ lỗi định hướng (mentor chỉ gợi mở không viết hộ code) và tạo đề bài thực hành.',
    result: 'Prompt nâng cao giúp kiểm soát hành vi và logic đầu ra của AI (không lộ code lời giải, loại bỏ nhiễu khái niệm Class), định hướng học viên chuyển từ tiếp nhận thụ động sang tư duy chủ động.',
    img1: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=600&q=80',
    img2: 'https://images.unsplash.com/photo-1675557009875-122129623e59?w=600&q=80',
    img3: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    link: 'https://drive.google.com/file/d/12iExKeVwT_2aEXIelc5vLMsjkFo-WOva/view?usp=drive_link',
  },
  {
    num: '04',
    category: 'Bài tập 4 - Chương 4.4',
    title: 'Hợp tác trực tuyến dự án',
    goal: 'Tổ chức, phân công và quản lý tiến độ dự án sự kiện "English Festival 2026" cho 5 thành viên thông qua sự kết hợp của các nền tảng số.',
    process: 'Thiết lập bảng Kanban Trello (Ý tưởng, Cần làm, Đang làm, Hoàn thành), phân bổ các đầu việc (viết kịch bản MC Rung chuông vàng, thiết kế banner) và quy hoạch Google Drive chung thành 3 phân khu (Noi_dung, Truyen_thong, Hau_can).',
    result: 'Xây dựng quy trình làm việc nhóm đồng bộ trực tuyến. Rút ngắn 50% thời gian kiểm duyệt kịch bản và theo sát tiến độ công việc thông qua tính năng bình luận, gán thẻ và đặt hạn chót (Deadline) nghiêm ngặt.',
    img1: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
    img2: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80',
    img3: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80',
    link: 'https://drive.google.com/file/d/1VS6vFGSXG5Hffp6hP1rPIzBfDgyuBGs9/view?usp=drive_link',
  },
  {
    num: '05',
    category: 'Bài tập 5 - Chương 5.4',
    title: 'Sáng tạo nội dung với AI',
    goal: 'Ứng dụng tổ hợp công cụ Trí tuệ nhân tạo (Gemini, DALL-E 3, Canva AI) để thiết kế ấn phẩm số: "Cẩm nang Sinh viên Công nghệ: Tối ưu hóa bộ công cụ số".',
    process: 'Dùng Gemini phác thảo cấu trúc dàn ý bài viết, sử dụng DALL-E 3 sinh ảnh bìa (Kỹ sư công nghệ trong phòng lab) cùng các icon line-art tối giản (Cloud, Kanban), và dùng Canva AI tách nền và dàn trang hoàn thiện.',
    result: 'Sản xuất thành công cẩm nang số chuyên nghiệp hướng dẫn đồng bộ hóa Google Drive/Trello/Meet. Tăng 70% hiệu suất sáng tạo và chuyển dịch vai trò cá nhân thành "đạo diễn nội dung".',
    img1: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80',
    img2: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80',
    img3: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&q=80',
    link: 'https://drive.google.com/file/d/1UI3Bhf1FEG-2CDE1AzoAFhxU6TJ0VCdl/view?usp=drive_link',
  },
  {
    num: '06',
    category: 'Bài tập 6 - Chương 6.4',
    title: 'Sử dụng AI có trách nhiệm',
    goal: 'Xây dựng bộ nguyên tắc liêm chính học thuật cá nhân khi ứng dụng AI phục vụ học tập tại Đại học Công nghệ.',
    process: 'Nghiên cứu các quy định về đạo đức AI. Thiết lập bộ 6 quy tắc cá nhân: luôn trích dẫn nguồn AI, không dùng AI sao chép bài làm, luôn kiểm chứng chéo thông tin chuyên môn.',
    result: 'Bản cam kết sử dụng AI có trách nhiệm giúp định hướng hành vi tự học và bảo mật dữ liệu học thuật số.',
    img1: `${import.meta.env.BASE_URL}media__1780772903013.jpg`,
    img2: `${import.meta.env.BASE_URL}media__1780772900525.png`,
    img3: `${import.meta.env.BASE_URL}media__1780772897666.png`,
    link: 'https://drive.google.com/file/d/18xLWNjajsEJ9LIBQjc4ZmenmqcFLWD6m/view?usp=drive_link',
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="bg-darkBg text-textGray rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 pb-32 relative z-30 -mt-10 sm:-mt-12 md:-mt-14 w-full select-none"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Heading */}
        <FadeIn delay={0} y={40} duration={0.8} className="mb-16 sm:mb-20 md:mb-28">
          <h2
            className="hero-heading font-black uppercase text-center leading-none"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Bài tập dự án
          </h2>
        </FadeIn>

        {/* Project Cards Stack */}
        <div className="w-full flex flex-col gap-10">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.num} index={index} project={project} />
          ))}
        </div>

        {/* Section: Tổng kết môn học */}
        <div id="reflection" className="w-full mt-40 border-t border-[#D7E2EA]/10 pt-20">
          <FadeIn delay={0} y={40} duration={0.8} className="mb-12">
            <h2
              className="hero-heading font-black uppercase text-center leading-none"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
            >
              Tổng kết môn học
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mt-8">
            <FadeIn delay={0.1} y={30} duration={0.8}>
              <motion.div
                whileHover={{
                  y: -8,
                  borderColor: 'rgba(168, 85, 247, 0.4)',
                  boxShadow: '0 15px 35px -15px rgba(168, 85, 247, 0.25)',
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="bg-[#111] p-8 rounded-[30px] border border-[#D7E2EA]/10 h-full flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <h3 className="text-lg uppercase tracking-wider font-semibold mb-4 text-[#D7E2EA] transition-colors duration-300 group-hover:text-purple-400">
                    Kiến thức & Kỹ năng
                  </h3>
                  <p className="font-light leading-relaxed text-[#D7E2EA]/70 text-sm">
                    Môn học đã trang bị cho mình nền tảng vững chắc về quản trị dữ liệu số, tư duy khai thác tài nguyên khoa học nâng cao, kỹ năng Prompt Engineering thực tế và quy trình cộng tác làm việc nhóm hiện đại. Đây là bệ phóng quan trọng giúp nâng cao năng lực học tập số của mình.
                  </p>
                </div>
              </motion.div>
            </FadeIn>

            <FadeIn delay={0.2} y={30} duration={0.8}>
              <motion.div
                whileHover={{
                  y: -8,
                  borderColor: 'rgba(236, 72, 153, 0.4)',
                  boxShadow: '0 15px 35px -15px rgba(236, 72, 153, 0.25)',
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="bg-[#111] p-8 rounded-[30px] border border-[#D7E2EA]/10 h-full flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <h3 className="text-lg uppercase tracking-wider font-semibold mb-4 text-[#D7E2EA]">
                    Điều tâm đắc nhất
                  </h3>
                  <p className="font-light leading-relaxed text-[#D7E2EA]/70 text-sm">
                    Mình cảm thấy tâm đắc nhất là được tiếp cận và thực hành trực tiếp các công cụ AI tạo sinh tiên tiến, học cách viết Prompt có cấu trúc rõ ràng để khai thác triệt để sức mạnh của AI trong việc tóm tắt bài báo khoa học và hỗ trợ tư duy học tập một cách có trách nhiệm.
                  </p>
                </div>
              </motion.div>
            </FadeIn>

            <FadeIn delay={0.3} y={30} duration={0.8}>
              <motion.div
                whileHover={{
                  y: -8,
                  borderColor: 'rgba(59, 130, 246, 0.4)',
                  boxShadow: '0 15px 35px -15px rgba(59, 130, 246, 0.25)',
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="bg-[#111] p-8 rounded-[30px] border border-[#D7E2EA]/10 h-full flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <h3 className="text-lg uppercase tracking-wider font-semibold mb-4 text-[#D7E2EA]">
                    Thách thức & Vượt qua
                  </h3>
                  <p className="font-light leading-relaxed text-[#D7E2EA]/70 text-sm">
                    Thách thức lớn nhất của mình là học cách cân bằng giữa thiết kế mạch nhúng (phần cứng) và việc tích hợp các kỹ năng số mới một cách linh hoạt. Mình đã vượt qua nhờ lập kế hoạch dự án nhóm chi tiết, phân chia vai trò rõ ràng và liên tục phản biểu chéo các kết quả tìm kiếm.
                  </p>
                </div>
              </motion.div>
            </FadeIn>
          </div>
        </div>

        {/* Contact & Footer block at the bottom */}
        <div
          id="contact"
          className="max-w-5xl mx-auto mt-32 border-t border-[#D7E2EA]/10 pt-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 w-full"
        >
          <div className="flex flex-col text-left">
            <h3 className="hero-heading font-black text-4xl uppercase mb-2">Trần Tấn Tài</h3>
            <p className="text-[#D7E2EA]/60 uppercase tracking-widest text-sm font-light">
              Mã SV: 25020785 | Ngành: Kỹ thuật máy tính
            </p>
            <p className="text-[#D7E2EA]/40 uppercase tracking-widest text-xs font-light mt-1">
              Trường Đại Học Công Nghệ - ĐHQGHN
            </p>
          </div>
          <div className="flex flex-col text-left md:text-right gap-2">
            <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/40">Thông tin liên hệ</p>
            <Magnet strength={3} padding={40}>
              <a
                href="mailto:25020785@vnu.edu.vn"
                className="text-[#D7E2EA] font-semibold text-lg md:text-xl hover:text-white transition-colors duration-200 block"
              >
                25020785@vnu.edu.vn
              </a>
            </Magnet>
            <p className="text-[#D7E2EA]/30 text-xs mt-4">
              &copy; {new Date().getFullYear()} Trần Tấn Tài. Tất cả quyền được bảo lưu.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{ index: number; project: Project }> = ({ index, project }) => {
  const cardContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardContainerRef,
    offset: ['start start', 'end start'],
  });

  const totalCards = 6;
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;

  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardContainerRef}
      className="h-[85vh] flex justify-center items-start sticky top-24 md:top-32 w-full"
      style={{
        paddingTop: `${index * 28}px`,
      }}
    >
      <motion.div
        style={{
          scale,
        }}
        className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-5 sm:gap-6 md:gap-7 shadow-2xl"
      >
        {/* Top Row */}
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            {/* Number */}
            <span
              className="font-black text-[#D7E2EA] leading-none shrink-0"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
            >
              {project.num}
            </span>
            {/* Category + Name */}
            <div className="flex flex-col text-left">
              <span className="text-xs sm:text-sm uppercase tracking-wider opacity-60 text-[#D7E2EA]">
                {project.category}
              </span>
              <h3
                className="font-semibold uppercase text-[#D7E2EA] leading-tight"
                style={{ fontSize: 'clamp(1rem, 2.5vw, 2.5rem)' }}
              >
                {project.title}
              </h3>
            </div>
          </div>
          {/* Live Project Button wrapped with Magnet */}
          <Magnet strength={3} padding={60}>
            <LiveProjectButton
              label="Chi tiết"
              disabled={!project.link}
              onClick={() => {
                if (project.link) {
                  window.open(project.link, '_blank', 'noopener,noreferrer');
                }
              }}
            />
          </Magnet>
        </div>

        {/* Middle Row - Assignment details (Goal, Process, Result) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left border-t border-b border-[#D7E2EA]/10 py-5 my-1">
          <div>
            <h4 className="text-xs uppercase tracking-widest opacity-40 font-bold mb-1">Mục tiêu bài tập</h4>
            <p className="text-xs sm:text-sm font-light leading-relaxed text-[#D7E2EA]/80 break-words">{project.goal}</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest opacity-40 font-bold mb-1">Quy trình thực hiện</h4>
            <p className="text-xs sm:text-sm font-light leading-relaxed text-[#D7E2EA]/80 break-words">{project.process}</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest opacity-40 font-bold mb-1">Kết quả & Minh chứng</h4>
            <p className="text-xs sm:text-sm font-light leading-relaxed text-[#D7E2EA]/80 break-words">{project.result}</p>
          </div>
        </div>

        {/* Bottom Row - Two Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-4 sm:gap-6 w-full">
          {/* Left Column (40% width) */}
          <div className="md:col-span-4 flex flex-col gap-4 sm:gap-6">
            <TiltImage
              src={project.img1}
              alt={`${project.title} - view 1`}
              heightStyle="clamp(90px, 12vw, 150px)"
            />
            <TiltImage
              src={project.img2}
              alt={`${project.title} - view 2`}
              heightStyle="clamp(110px, 15vw, 190px)"
            />
          </div>

          {/* Right Column (60% width) */}
          <div className="md:col-span-6 flex">
            <TiltImage
              src={project.img3}
              alt={`${project.title} - hero view`}
              className="min-h-[180px] md:h-auto"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const TiltImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  heightStyle?: string;
}> = ({ src, alt, className = '', style, heightStyle }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Normalised offset (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    // Maximum 3D tilt angles (15 degrees)
    setRotateX(-mouseY * 15);
    setRotateY(mouseX * 15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const isHovered = rotateX !== 0 || rotateY !== 0;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`overflow-hidden rounded-[30px] sm:rounded-[40px] md:rounded-[40px] w-full relative group cursor-pointer ${
        heightStyle ? '' : 'flex'
      } ${className}`}
      style={{
        perspective: '1000px',
        ...style,
      }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[40px]"
        style={{
          height: heightStyle || '100%',
        }}
        animate={{
          rotateX,
          rotateY,
          scale: isHovered ? 1.04 : 1,
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      />
      {/* Glossy sheen overlay reflection */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};
