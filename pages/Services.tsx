
import React from 'react';
import { 
  FileText, 
  MessageSquare, 
  Handshake, 
  LayoutDashboard,
  ShieldCheck,
  Zap,
  Target,
  ArrowRight
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <ShieldCheck className="h-8 w-8 text-[#0EA5E9]" />,
      title: "AI 권리분석 엔진",
      description: "등기부등본, 건축물대장, 토지대장을 단 1초 만에 분석하여 근저당, 압류, 법정지상권 등의 위험 요소를 탐지합니다.",
      features: ["법적 고위험 요소 자동 추출", "변동 사항 실시간 알림", "간편 요약 보고서 생성"]
    },
    {
      icon: <MessageSquare className="h-8 w-8 text-[#0EA5E9]" />,
      title: "24/7 스마트 챗봇",
      description: "단순 매물 문의부터 대출 상담, 정책 질문까지 AI가 답변하여 공인중개사의 업무 효율을 비약적으로 높여줍니다.",
      features: ["카카오톡/웹 연동", "맞춤형 매물 답변", "상담 기록 CRM 자동 저장"]
    },
    {
      icon: <Target className="h-8 w-8 text-[#0EA5E9]" />,
      title: "초개인화 매물 매칭",
      description: "MZ세대의 라이프스타일과 투자 성향 데이터를 바탕으로, 말하지 않아도 선호하는 매물을 정확하게 찾아냅니다.",
      features: ["관심사 기반 필터링", "유사 매물 추천 알고리즘", "매수 전환율 분석"]
    },
    {
      icon: <LayoutDashboard className="h-8 w-8 text-[#0EA5E9]" />,
      title: "에이전트 CRM 플러스",
      description: "고객 관리부터 매물 홍보, 계약 일정까지 한 번에 관리하는 공인중개사 전용 통합 비즈니스 대시보드입니다.",
      features: ["계약 프로세스 자동화", "홍보용 이미지/영상 생성", "팀 협업 툴 지원"]
    }
  ];

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl font-bold mb-6">부동산 업무의 새로운 기준,<br />PropAI 서비스</h1>
          <p className="text-slate-500 text-lg">단순한 검색을 넘어, 인공지능이 업무의 전 과정을 효율적으로 자동화합니다.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <div key={index} className="group p-8 rounded-3xl border border-slate-100 bg-[#F8FAFC] hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="bg-white p-4 rounded-2xl inline-block shadow-sm mb-8 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">{service.description}</p>
              <div className="space-y-3">
                {service.features.map((f, i) => (
                  <div key={i} className="flex items-center text-sm text-slate-500">
                    <Zap className="h-4 w-4 text-[#38BDF8] mr-2" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <button className="mt-10 flex items-center text-[#0EA5E9] font-bold group-hover:translate-x-2 transition-transform">
                더 알아보기 <ArrowRight className="h-5 w-5 ml-2" />
              </button>
            </div>
          ))}
        </div>

        {/* Special Feature */}
        <div className="mt-24 relative rounded-3xl overflow-hidden bg-[#0F172A] text-white py-16 px-12">
          <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
            <img 
              src="https://loremflickr.com/800/600/artificial_intelligence,robot" 
              className="w-full h-full object-cover opacity-50"
              alt="AI Concept"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0F172A]"></div>
          </div>
          <div className="relative z-10 max-w-lg">
            <h2 className="text-3xl font-bold mb-6">공인중개사 전용<br /><span className="text-[#38BDF8]">AI 마케팅 자동화</span></h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              매물 사진 한 장만 올려주세요. AI가 매력적인 설명 문구 작성부터 블로그 포스팅, SNS 광고 이미지 생성까지 모든 마케팅 업무를 대신 수행합니다.
            </p>
            <button className="bg-white text-[#0F172A] px-8 py-3 rounded-xl font-bold hover:bg-[#38BDF8] transition-colors">
              베타 서비스 신청
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
