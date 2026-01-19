
import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Github, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F172A] text-slate-400 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 text-white mb-6">
              <Cpu className="h-6 w-6 text-[#38BDF8]" />
              <span className="text-xl font-bold tracking-tight">PropAI</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              인공지능과 빅데이터를 기반으로 더 투명하고 효율적인 부동산 시장의 미래를 만들어갑니다.
            </p>
            <div className="flex space-x-4">
              <Twitter className="h-5 w-5 hover:text-[#38BDF8] cursor-pointer" />
              <Linkedin className="h-5 w-5 hover:text-[#38BDF8] cursor-pointer" />
              <Github className="h-5 w-5 hover:text-[#38BDF8] cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-6">서비스</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/details" className="hover:text-white transition-colors">AI 시장 데이터</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">자동 권리분석</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">매물 추천 서비스</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">교육 프로그램</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">회사 소개</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">비전 & 미션</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">채용 안내</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">파트너십</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">공지사항</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">고객 지원</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/contact" className="hover:text-white transition-colors">자주 묻는 질문</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">1:1 문의</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">서비스 이용약관</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">개인정보 처리방침</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs">
          <p>© 2024 PropAI Corp. All rights reserved. 사업자등록번호: 000-00-00000 | 대표: 홍길동</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
