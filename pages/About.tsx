
import React from 'react';
import { Users, Lightbulb, GraduationCap, Calendar, CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  const curriculum = [
    { title: "부동산 AI 기초", content: "AI의 원리 및 부동산 시장 적용 사례 분석" },
    { title: "프롬프트 엔지니어링", content: "효과적인 고객 응대 및 매물 홍보 문구 작성 실습" },
    { title: "빅데이터 활용법", content: "PropAI 대시보드 해석 및 투자 제안서 작성 실무" },
    { title: "디지털 마케팅", content: "SNS 광고 및 자동화 도구를 활용한 신규 고객 확보" }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Vision Header */}
      <section className="bg-[#F8FAFC] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-8">기술로 부동산 가치를 재정의합니다</h1>
          <p className="text-slate-500 max-w-3xl mx-auto text-lg leading-relaxed">
            PropAI는 파편화된 부동산 데이터를 인공지능 기술로 통합하여 모든 사람이 공정하고 투명한 기회를 가질 수 있는 세상을 꿈꿉니다. 
            단순히 정보를 제공하는 것에 그치지 않고, 공인중개사가 디지털 시대의 전문가로 거듭날 수 있도록 함께 성장합니다.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-[#0EA5E9]/10 rounded-2xl flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-[#0EA5E9]" />
              </div>
              <h3 className="text-xl font-bold">인본주의 기술</h3>
              <p className="text-sm text-slate-500 leading-relaxed">우리의 기술은 사람의 역할을 대체하는 것이 아니라, 사람이 더 가치 있는 일에 집중할 수 있도록 돕는 도구입니다.</p>
            </div>
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-[#0EA5E9]/10 rounded-2xl flex items-center justify-center mx-auto">
                <Lightbulb className="h-8 w-8 text-[#0EA5E9]" />
              </div>
              <h3 className="text-xl font-bold">데이터 투명성</h3>
              <p className="text-sm text-slate-500 leading-relaxed">누구에게나 평등한 정보 접근성을 보장하여 정보 비대칭이 없는 깨끗한 부동산 시장을 지향합니다.</p>
            </div>
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-[#0EA5E9]/10 rounded-2xl flex items-center justify-center mx-auto">
                <GraduationCap className="h-8 w-8 text-[#0EA5E9]" />
              </div>
              <h3 className="text-xl font-bold">지속적 교육</h3>
              <p className="text-sm text-slate-500 leading-relaxed">기술의 발전에 소외되는 사람이 없도록 공인중개사를 위한 지속적인 교육과 지원 시스템을 구축합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Education Program */}
      <section className="py-24 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-3xl font-bold">공인중개사를 위한<br /><span className="text-[#38BDF8]">AI 리터러시 교육 프로그램</span></h2>
              <p className="text-slate-400 leading-relaxed">
                변화하는 시장 환경에서 경쟁력을 잃지 마세요. PropAI가 제공하는 교육 프로그램을 통해 AI를 가장 잘 활용하는 전문가로 거듭날 수 있습니다.
              </p>
              <div className="flex items-center space-x-4">
                <Calendar className="h-6 w-6 text-[#38BDF8]" />
                <div>
                  <div className="text-sm font-bold">매월 2회 정기 개설</div>
                  <div className="text-xs text-slate-500">온라인/오프라인 동시 진행</div>
                </div>
              </div>
              <button className="bg-[#0EA5E9] px-8 py-3 rounded-lg font-bold">수강 신청하기</button>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
                {curriculum.map((item, idx) => (
                  <div key={idx} className="flex space-x-4 p-4 hover:bg-white/5 transition-colors rounded-xl">
                    <div className="h-8 w-8 bg-[#38BDF8] text-[#0F172A] flex items-center justify-center rounded-lg font-bold text-xs shrink-0">
                      0{idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{item.title}</h4>
                      <p className="text-xs text-slate-400">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
