import React from 'react';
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
            <FadeIn
              key={service.num}
              delay={index * 0.1}
              y={30}
              duration={0.8}
              className="border-t border-[rgba(12,12,12,0.15)] last:border-b"
            >
              <div className="flex gap-6 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 items-center text-left">
                {/* Number */}
                <span
                  className="font-black text-[#0C0C0C] leading-none shrink-0"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {service.num}
                </span>

                {/* Name + Description stacked */}
                <div className="flex flex-col gap-2">
                  <h3
                    className="font-medium uppercase text-[#0C0C0C]"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="font-light leading-relaxed max-w-2xl opacity-60 text-[#0C0C0C]"
                    style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                  >
                    {service.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
