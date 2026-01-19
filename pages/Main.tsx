
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  ShieldCheck, 
  Search, 
  ChevronRight, 
  Building2, 
  BarChart3, 
  Users2,
  BrainCircuit,
  Zap
} from 'lucide-react';

const Main: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-[#0F172A]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://loremflickr.com/1600/900/skyscraper,technology" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-transparent to-transparent opacity-90"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0F172A]"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-[#38BDF8] text-xs font-semibold mb-6 animate-pulse">
              <Zap className="h-4 w-4" />
              <span>부동산 AI 기술의 정점, PropAI 2.0 출시</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              직감보다 정확한 데이터,<br />
              <span className="text-gradient">AI가 여는 부동산의 미래</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              공인중개사에게는 강력한 무기를, 투자자에게는 확실한 근거를 제공합니다. 
              복잡한 권리 분석부터 수익률 계산까지, PropAI가 3초 만에 완료합니다.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/contact" 
                className="bg-[#0EA5E9] hover:bg-[#38BDF8] text-white px-8 py-4 rounded-lg font-bold text-center transition-all transform hover:scale-105"
              >
                AI 분석 리포트 무료 체험
              </Link>
              <Link 
                to="/services" 
                className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20 px-8 py-4 rounded-lg font-bold text-center transition-all"
              >
                서비스 자세히 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">왜 AI 부동산 중개인가요?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">기존 방식의 한계를 넘어, 데이터 중심의 스마트한 의사결정이 경쟁력이 됩니다.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-8">
              <div className="p-6 bg-[#F8FAFC] rounded-2xl border border-slate-100 flex items-start space-x-4">
                <div className="bg-red-100 p-3 rounded-xl">
                  <TrendingUp className="h-6 w-6 text-red-500" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">기존 방식의 비효율</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">수작업으로 이루어지는 등기부 분석과 감에 의존한 시세 예측은 사고의 위험과 기회비용을 초래합니다.</p>
                </div>
              </div>
              <div className="p-6 bg-[#F0F9FF] rounded-2xl border border-[#38BDF8]/20 flex items-start space-x-4">
                <div className="bg-[#38BDF8] p-3 rounded-xl">
                  <ShieldCheck className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-[#0EA5E9]">PropAI의 혁신 솔루션</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">수백만 건의 실거래 데이터와 판례를 학습한 AI가 리스크를 사전에 차단하고 정확한 미래 가치를 제안합니다.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://loremflickr.com/800/600/analytics,dashboard" 
                alt="Solution Graphic" 
                className="rounded-3xl shadow-2xl border border-slate-100"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#0F172A] p-6 rounded-2xl text-white hidden lg:block shadow-xl">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="text-sm font-medium">실시간 데이터 분석 중...</span>
                </div>
                <div className="text-2xl font-bold">정확도 99.4%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">핵심 기능</h2>
            <p className="text-slate-500">부동산 전문가들이 인정한 강력한 분석 도구</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <BrainCircuit className="h-12 w-12 text-[#0EA5E9] mb-6" />
              <h3 className="text-xl font-bold mb-4">자동 권리분석</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                복잡한 등기부등본과 건축물대장을 AI가 즉시 판독하여 위험 요소를 6단계로 분류하여 보고합니다.
              </p>
              <Link to="/services" className="text-[#0EA5E9] font-bold text-sm inline-flex items-center hover:underline">
                더 보기 <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <BarChart3 className="h-12 w-12 text-[#0EA5E9] mb-6" />
              <h3 className="text-xl font-bold mb-4">AI 시세 예측</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                빅데이터 시뮬레이션을 통해 향후 2년간의 예상 시세와 수익률을 정확한 근거와 함께 제공합니다.
              </p>
              <Link to="/services" className="text-[#0EA5E9] font-bold text-sm inline-flex items-center hover:underline">
                더 보기 <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <Search className="h-12 w-12 text-[#0EA5E9] mb-6" />
              <h3 className="text-xl font-bold mb-4">스마트 매칭</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                사용자의 투자 성향과 라이프스타일을 분석하여 가장 적합한 매물을 우선순위별로 큐레이션합니다.
              </p>
              <Link to="/services" className="text-[#0EA5E9] font-bold text-sm inline-flex items-center hover:underline">
                더 보기 <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="inline-block px-4 py-1 bg-white/10 rounded-full text-[#38BDF8] font-semibold text-sm">중개사용 혜택</div>
              <h2 className="text-3xl font-bold">압도적인 업무 효율,<br />신뢰받는 중개 전문가</h2>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-center"><ChevronRight className="h-5 w-5 text-[#38BDF8] mr-2" /> 매물 확보 및 브리핑 시간 70% 단축</li>
                <li className="flex items-center"><ChevronRight className="h-5 w-5 text-[#38BDF8] mr-2" /> 객관적 데이터를 통한 고객 설득력 향상</li>
                <li className="flex items-center"><ChevronRight className="h-5 w-5 text-[#38BDF8] mr-2" /> 중개 사고 방지를 위한 자동 필터링 시스템</li>
              </ul>
            </div>
            <div className="space-y-8">
              <div className="inline-block px-4 py-1 bg-white/10 rounded-full text-[#38BDF8] font-semibold text-sm">투자자용 혜택</div>
              <h2 className="text-3xl font-bold">확실한 근거 기반의<br />데이터 드리븐 투자</h2>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-center"><ChevronRight className="h-5 w-5 text-[#38BDF8] mr-2" /> 비대칭 정보 해소로 손실 위험 최소화</li>
                <li className="flex items-center"><ChevronRight className="h-5 w-5 text-[#38BDF8] mr-2" /> 최적의 매수/매도 타이밍 알림 서비스</li>
                <li className="flex items-center"><ChevronRight className="h-5 w-5 text-[#38BDF8] mr-2" /> 맞춤형 자산 관리 포트폴리오 자동 생성</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-[#0EA5E9] mb-2">1,500+</div>
              <div className="text-slate-500 text-sm">파트너 중개소</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#0EA5E9] mb-2">2.5M</div>
              <div className="text-slate-500 text-sm">분석 데이터 건수</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#0EA5E9] mb-2">98%</div>
              <div className="text-slate-500 text-sm">사용자 만족도</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#0EA5E9] mb-2">10TB+</div>
              <div className="text-slate-500 text-sm">매일 처리되는 데이터</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#0F172A] to-[#1E293B] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
          <BrainCircuit className="w-full h-full text-white" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">당신의 부동산 파트너,<br />AI와 함께 시작하세요.</h2>
          <p className="text-slate-400 mb-12 text-lg">지금 신청하시면 첫 번째 분석 리포트와 교육 프로그램을 무료로 제공합니다.</p>
          <div className="flex justify-center">
            <Link 
              to="/contact" 
              className="bg-[#38BDF8] hover:bg-[#0EA5E9] text-white px-10 py-5 rounded-xl font-bold text-xl transition-all shadow-lg shadow-[#38BDF8]/20"
            >
              무료 리포트 받아보기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Main;
