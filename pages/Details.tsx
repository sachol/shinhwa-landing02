
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, BarChart, Bar 
} from 'recharts';
import { Download, Share2, Info, TrendingUp, Filter } from 'lucide-react';

const data = [
  { name: '22.01', price: 820, predict: 820 },
  { name: '22.06', price: 850, predict: 855 },
  { name: '22.12', price: 830, predict: 840 },
  { name: '23.06', price: 880, predict: 875 },
  { name: '23.12', price: 920, predict: 910 },
  { name: '24.06', price: 950, predict: 955 },
  { name: '24.12', price: 980, predict: 990 },
  { name: '25.06', price: null, predict: 1050 },
  { name: '25.12', price: null, predict: 1120 },
];

const Details: React.FC = () => {
  return (
    <div className="bg-[#F8FAFC] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-[#0F172A] mb-2">지역별 부동산 데이터 센터</h1>
            <p className="text-slate-500">빅데이터 분석을 통한 실시간 시세 및 AI 예측 레포트</p>
          </div>
          <div className="flex space-x-2">
            <button className="flex items-center space-x-2 px-4 py-2 border border-slate-200 rounded-lg bg-white text-sm hover:bg-slate-50">
              <Download className="h-4 w-4" /> <span>PDF 다운로드</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-[#0EA5E9] text-white rounded-lg text-sm hover:bg-[#38BDF8]">
              <Share2 className="h-4 w-4" /> <span>공유하기</span>
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Chart Card */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg flex items-center">
                <TrendingUp className="h-5 w-5 text-[#0EA5E9] mr-2" />
                강남구 아파트 지수 및 AI 예측
              </h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-[#0EA5E9]"></div>
                  <span className="text-xs text-slate-500">실거래가</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-[#38BDF8] opacity-50"></div>
                  <span className="text-xs text-slate-500">AI 예측</span>
                </div>
              </div>
            </div>
            
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="predict" stroke="#38BDF8" strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPrice)" />
                  <Area type="monotone" dataKey="price" stroke="#0EA5E9" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 rounded-xl flex items-start space-x-3">
              <Info className="h-5 w-5 text-[#0EA5E9] mt-0.5" />
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong>AI 인사이트:</strong> 해당 지역은 2025년 상반기까지 완만한 상승세가 예상됩니다. 특히 역세권 84㎡ 타입의 매물 희소성이 높아짐에 따라 평당 단가가 주변 시세보다 5.2% 빠르게 상승할 것으로 예측됩니다.
              </p>
            </div>
          </div>

          {/* Side Info Panel */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-lg mb-4">필터 설정</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase">지역 선택</label>
                  <select className="w-full p-3 bg-[#F8FAFC] border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]">
                    <option>서울특별시 강남구</option>
                    <option>서울특별시 서초구</option>
                    <option>서울특별시 송파구</option>
                    <option>경기도 성남시 분당구</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase">매물 유형</label>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-3 py-1.5 rounded-full bg-[#0EA5E9] text-white text-xs font-medium">아파트</button>
                    <button className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-500 text-xs font-medium hover:bg-slate-200">오피스텔</button>
                    <button className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-500 text-xs font-medium hover:bg-slate-200">상가/사무실</button>
                  </div>
                </div>
                <button className="w-full py-3 bg-[#0F172A] text-white rounded-lg font-bold text-sm mt-2 flex items-center justify-center space-x-2">
                  <Filter className="h-4 w-4" />
                  <span>조건 적용하기</span>
                </button>
              </div>
            </div>

            <div className="bg-[#0F172A] p-6 rounded-2xl text-white">
              <h3 className="font-bold text-lg mb-2">프리미엄 레포트</h3>
              <p className="text-xs text-slate-400 mb-6">심층 분석 데이터와 투자 유망 단지 리스트를 포함한 전체 보고서를 열람하세요.</p>
              <button className="w-full py-3 bg-[#38BDF8] text-[#0F172A] rounded-lg font-bold text-sm">
                구독 시작하기
              </button>
            </div>
          </div>
        </div>

        {/* Prediction Methodology */}
        <div className="mt-12 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold mb-8">AI 수익률 예측 시뮬레이션</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border-l-4 border-[#38BDF8] pl-6 py-2">
              <h4 className="font-bold text-[#0F172A] mb-2 text-sm uppercase tracking-wider">01. 데이터 수집</h4>
              <p className="text-sm text-slate-500 leading-relaxed">전국 5,000만 건 이상의 실거래가, 공시지가, 인근 편의시설, 학군 정보를 매일 수집합니다.</p>
            </div>
            <div className="border-l-4 border-[#38BDF8] pl-6 py-2">
              <h4 className="font-bold text-[#0F172A] mb-2 text-sm uppercase tracking-wider">02. 딥러닝 분석</h4>
              <p className="text-sm text-slate-500 leading-relaxed">Transformer 기반 알고리즘이 복합적인 상관관계를 분석하여 시계열 예측 모델을 생성합니다.</p>
            </div>
            <div className="border-l-4 border-[#38BDF8] pl-6 py-2">
              <h4 className="font-bold text-[#0F172A] mb-2 text-sm uppercase tracking-wider">03. 투자 제안</h4>
              <p className="text-sm text-slate-500 leading-relaxed">시장 흐름과 리스크를 반영하여 사용자 맞춤형 최적의 수익률 시뮬레이션을 도출합니다.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
