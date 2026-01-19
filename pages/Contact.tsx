
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const faqs = [
    { q: "공인중개사가 아니어도 이용 가능한가요?", a: "네, 일반 투자자를 위한 AI 시세 분석 및 매물 추천 서비스도 제공하고 있습니다." },
    { q: "서비스 이용료는 얼마인가요?", a: "기본적인 시세 조회는 무료이며, 심층 분석 리포트와 CRM 기능은 멤버십 구독을 통해 이용하실 수 있습니다." },
    { q: "데이터의 정확도는 어느 정도인가요?", a: "국토교통부 실거래가 기반으로 분석하며, 예측 모델의 평균 오차율은 3% 이내입니다." }
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">무엇을 도와드릴까요?</h1>
          <p className="text-slate-500">파트너십 가입 신청부터 일반 상담까지, PropAI가 빠르게 응답합니다.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Info Side */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-lg mb-8">연락처 및 위치</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Mail className="h-5 w-5 text-[#0EA5E9] mt-1" />
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">이메일 문의</div>
                    <div className="text-sm text-slate-500">support@propai.kr</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="h-5 w-5 text-[#0EA5E9] mt-1" />
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">고객센터</div>
                    <div className="text-sm text-slate-500">1588-0000 (평일 09:00 - 18:00)</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="h-5 w-5 text-[#0EA5E9] mt-1" />
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">본사 주소</div>
                    <div className="text-sm text-slate-500">서울특별시 테헤란로 123 테크노빌딩 8층</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-lg mb-6 flex items-center">
                <HelpCircle className="h-5 w-5 text-[#0EA5E9] mr-2" /> 자주 묻는 질문
              </h3>
              <div className="space-y-6">
                {faqs.map((faq, i) => (
                  <div key={i} className="space-y-2">
                    <div className="text-sm font-bold text-[#0F172A]">Q. {faq.q}</div>
                    <div className="text-xs text-slate-500 leading-relaxed">{faq.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 relative">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                  <CheckCircle2 className="h-16 w-16 text-green-500" />
                  <h3 className="text-2xl font-bold">신청이 완료되었습니다!</h3>
                  <p className="text-slate-500">담당자가 확인 후 24시간 이내에 연락 드리겠습니다.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold mb-8">파트너십 및 서비스 신청</h3>
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-2 uppercase">이름 / 상호명</label>
                      <input 
                        required 
                        type="text" 
                        placeholder="성함 또는 부동산 상호를 입력하세요" 
                        className="w-full p-4 bg-[#F8FAFC] border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-2 uppercase">연락처</label>
                      <input 
                        required 
                        type="tel" 
                        placeholder="010-0000-0000" 
                        className="w-full p-4 bg-[#F8FAFC] border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] transition-all"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-400 mb-2 uppercase">이메일 주소</label>
                      <input 
                        required 
                        type="email" 
                        placeholder="email@example.com" 
                        className="w-full p-4 bg-[#F8FAFC] border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] transition-all"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-400 mb-2 uppercase">문의 유형</label>
                      <select className="w-full p-4 bg-[#F8FAFC] border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] appearance-none transition-all">
                        <option>공인중개사 파트너 가입 문의</option>
                        <option>일반 투자자 분석 리포트 신청</option>
                        <option>AI 리터러시 교육 프로그램 신청</option>
                        <option>시스템 기술 및 보안 문의</option>
                        <option>기타</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-400 mb-2 uppercase">문의 내용</label>
                      <textarea 
                        rows={5} 
                        placeholder="궁금하신 내용을 상세히 적어주세요." 
                        className="w-full p-4 bg-[#F8FAFC] border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] transition-all"
                      ></textarea>
                    </div>
                    <div className="md:col-span-2">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input type="checkbox" required className="w-5 h-5 rounded border-slate-200 text-[#0EA5E9] focus:ring-[#0EA5E9]" />
                        <span className="text-sm text-slate-500">개인정보 수집 및 이용 동의 (필수)</span>
                      </label>
                    </div>
                    <div className="md:col-span-2">
                      <button 
                        type="submit" 
                        className="w-full py-5 bg-[#0F172A] text-white rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-[#1E293B] transition-all"
                      >
                        <Send className="h-5 w-5" />
                        <span>문의 신청하기</span>
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
