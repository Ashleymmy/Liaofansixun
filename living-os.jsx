import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  BookOpen, Flame, Eye, Sword, CheckCircle2,
  LayoutDashboard, Edit3, Settings, Plus,
  MessageSquare, Share2, MoreHorizontal, ChevronRight,
  X, Menu, Home, Lightbulb, Target, Network, ArrowRight,
  Briefcase, TrendingUp, Zap, CheckCircle, Activity,
  Database, Code, Cpu, PenTool, Trash2, GripVertical,
  Star, Clock, AlertCircle, RefreshCw, Search
} from 'lucide-react';

// ── 初始数据 ──────────────────────────────────────────────
const initialMindset = [
  {
    id: 1,
    date: '2023-10-25 14:30',
    title: '关于团队协作的一次情绪化解',
    trigger: '同事反驳我的方案，我立刻觉得他针对我，想反唇相讥。',
    shame: '听不得不同意见，气量狭小，太没修养了。',
    awe: '一念嗔心起，结下恶缘只会让未来工作更难推进。',
    courage: '绝不做情绪的奴隶，立刻深呼吸闭嘴！',
    result: '心平气和请教他的想法，共同完善方案。',
  }
];

const initialIdeas = [
  { id: 1, type: '机会', title: 'AI+个人知识库的SaaS可能', content: '今天发现很多人痛点在于知识散落在各处。如果做一个基于个人OS的插件，自动抓取并向量化，是个好生意。', tags: ['商业洞察', 'AI'], date: '2小时前', color: 'bg-[#FEF9E6]' },
  { id: 2, type: '决策', title: '放弃接那个外包项目', content: '短期有几万块收入，但极度消耗精力，会影响我开发核心产品。根据模块三的年度目标，必须学会做减法。', tags: ['战略放弃', '时间管理'], date: '昨天', color: 'bg-[#FDF2F2]' },
  { id: 3, type: '新项目', title: '构建个人播客频道', content: '作为引流渠道。先列大纲：1. 讲了凡四训与创业；2. 独立开发者的日常。需要采购设备。', tags: ['内容营销', '待启动'], date: '10月20日', color: 'bg-[#F0F7F9]' },
  { id: 4, type: '顿悟', title: '散步时的灵光一现', content: '所有的焦虑都来自于对结果的执着，而不在于当下行动的缺失。专注于过程，结果自然显现。', tags: ['心流', '随笔'], date: '10月18日', color: 'bg-[#F5F2F9]' },
];

const initialTasks = [
  { id: 1, text: '完成 Landing Page 动效设计与联调', completed: false, color: 'cyan', status: 'todo' },
  { id: 2, text: '确定OS四大模块的数据流向设计', completed: true, color: 'emerald', status: 'done' },
  { id: 3, text: '采购播客录音设备并测试环境', completed: false, color: 'amber', status: 'inprogress' },
  { id: 4, text: '完成用户访谈，整理需求文档', completed: false, color: 'fuchsia', status: 'inprogress' },
];

const initialSkills = [
  { id: 1, label: '全栈开发', icon: 'Code', color: 'blue', level: 85, desc: 'React / Node / TypeScript', x: 25, y: 22 },
  { id: 2, label: '产品设计', icon: 'PenTool', color: 'rose', level: 72, desc: 'Figma / Design System', x: 72, y: 22 },
  { id: 3, label: '数据分析', icon: 'Database', color: 'emerald', level: 55, desc: 'SQL / Python / Viz', x: 18, y: 68 },
  { id: 4, label: '商业模式', icon: 'Briefcase', color: 'amber', level: 68, desc: 'GTM / 定价策略', x: 78, y: 68 },
  { id: 5, label: '心智管理', icon: 'Flame', color: 'purple', level: 90, desc: '了凡四训 / 冥想', x: 85, y: 45 },
];

// ── 主应用 ─────────────────────────────────────────────────
export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // 全局状态提升与本地持久化 (Local Storage)
  const [mindsetPosts, setMindsetPosts] = useState(() => {
    try { const d = JSON.parse(localStorage.getItem('os_mindset')); return d && d.length ? d : initialMindset; } catch { return initialMindset; }
  });
  const [ideas, setIdeas] = useState(() => {
    try { const d = JSON.parse(localStorage.getItem('os_ideas')); return d && d.length ? d : initialIdeas; } catch { return initialIdeas; }
  });
  const [tasks, setTasks] = useState(() => {
    try { const d = JSON.parse(localStorage.getItem('os_tasks')); return d && d.length ? d : initialTasks; } catch { return initialTasks; }
  });
  const [skills, setSkills] = useState(() => {
    try { const d = JSON.parse(localStorage.getItem('os_skills')); return d && d.length ? d : initialSkills; } catch { return initialSkills; }
  });

  useEffect(() => localStorage.setItem('os_mindset', JSON.stringify(mindsetPosts)), [mindsetPosts]);
  useEffect(() => localStorage.setItem('os_ideas', JSON.stringify(ideas)), [ideas]);
  useEffect(() => localStorage.setItem('os_tasks', JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem('os_skills', JSON.stringify(skills)), [skills]);

  const navigateTo = (view) => {
    setCurrentView(view);
    setIsSidebarOpen(false);
  };

  if (currentView === 'landing') {
    return <LandingPage onNavigate={navigateTo} />;
  }

  return (
    <div className="flex h-screen bg-[#FDFCFB] text-stone-800 font-sans overflow-hidden">
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-stone-900/20 backdrop-blur-sm z-40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <Sidebar currentView={currentView} onNavigate={navigateTo} isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      <main className="flex-1 w-full flex flex-col h-screen overflow-hidden bg-[#FAFAFA] relative">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-stone-100 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-20">
          <div className="flex items-center">
            <button className="mr-4 text-stone-500 hover:text-stone-800 transition p-1.5 rounded-lg hover:bg-stone-100" onClick={() => setIsSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-bold font-serif flex items-center gap-2">
              {currentView === 'm1' && <><Flame className="w-5 h-5 text-rose-500" /> 心智洗炼</>}
              {currentView === 'm2' && <><Lightbulb className="w-5 h-5 text-amber-500" /> 灵感与决策</>}
              {currentView === 'm3' && <><Target className="w-5 h-5 text-blue-500" /> 商业目标看板</>}
              {currentView === 'm4' && <><Network className="w-5 h-5 text-purple-500" /> 技能多维脑图</>}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-stone-400 hidden md:block">LIVING System Online.</span>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          {currentView === 'm1' && <Module1_Mindset posts={mindsetPosts} setPosts={setMindsetPosts} />}
          {currentView === 'm2' && <Module2_Ideas ideas={ideas} setIdeas={setIdeas} />}
          {currentView === 'm3' && <Module3_Dashboard tasks={tasks} setTasks={setTasks} globalStats={{ ideasCount: ideas.length, mindsetCount: mindsetPosts.length }} />}
          {currentView === 'm4' && <Module4_Skills skills={skills} setSkills={setSkills} />}
        </div>
      </main>
    </div>
  );
}

// ── Landing Page ──────────────────────────────────────────
function LandingPage({ onNavigate }) {
  const [stage, setStage] = useState(0);
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animFrameRef = useRef(null);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 2600);
    const t2 = setTimeout(() => setStage(2), 2900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // 背景粒子漩涡动效 (跟随鼠标)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    let width, height;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: width / 2, y: height / 2 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // 监听触摸以支持移动端移动
    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    };
    window.addEventListener('touchmove', handleTouchMove);

    // 品牌四色 + 衍生色
    const colors = [
      '#f43f5e', '#fb7185', // rose
      '#f59e0b', '#fbbf24', // amber
      '#3b82f6', '#60a5fa', // blue
      '#a855f7', '#c084fc', // purple
      '#10b981', '#34d399', // emerald
    ];

    const particles = [];
    const numParticles = Math.min(400, (width * height) / 4000); // 根据屏幕自适应粒子数量

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: 0.2 + Math.random() * 1.2,
        length: 4 + Math.random() * 8,
        angle: 0,
        baseAlpha: 0.1 + Math.random() * 0.9,
      });
    }

    const animate = () => {
      // 尾迹效果
      ctx.fillStyle = 'rgba(250, 250, 250, 0.2)'; // 配合 #111 背景
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // 目标角度：垂直于中心 (切线方向) 加上一个轻微的螺旋向内
        // Math.atan2(dy, dx) 是指向鼠标的角度
        // + Math.PI/2 使其旋转, + (dist * 0.0005) 使其产生漩涡感
        const targetAngle = Math.atan2(dy, dx) + Math.PI / 2 + (dist * 0.001);

        // 缓动角度变化
        let angleDiff = targetAngle - p.angle;
        // 确保使用最短路径旋转
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

        p.angle += angleDiff * 0.1;

        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;

        // 屏幕边缘环绕
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // 绘制粒子
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        // 距离越近越亮，也可保持基础可见度
        const distRatio = Math.max(0, 1 - (dist / (width * 0.8)));
        ctx.globalAlpha = p.baseAlpha * (0.3 + distRatio * 0.7) * (stage === 0 ? 0.3 : 1); // 结合 stage 前期可能稍微暗点

        ctx.fillStyle = p.color;

        // 绘制类似 Antigravity 中的短虚线药丸形状
        ctx.beginPath();
        const rw = p.length;
        const rh = 1.5;
        // fallback 如果不支持 roundRect
        if (ctx.roundRect) {
          ctx.roundRect(-rw / 2, -rh / 2, rw, rh, rh / 2);
        } else {
          ctx.rect(-rw / 2, -rh / 2, rw, rh);
        }
        ctx.fill();

        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [stage]);

  const modules = [
    { id: 'm1', title: '心智洗炼', desc: '了凡四训心法，斩断妄念，保持情绪与心智的绝对清明。', icon: Flame, color: '#f43f5e', iconAnim: 'anim-icon-flame', layoutClass: 'md:col-span-7 md:row-span-1' },
    { id: 'm2', title: '灵感与决策', desc: '记录转瞬即逝的商业嗅觉、新项目构想与关键性决策。', icon: Lightbulb, color: '#f59e0b', iconAnim: 'anim-icon-bulb', layoutClass: 'md:col-span-5 md:row-span-2 md:flex-col md:items-start md:p-8 md:gap-8' },
    { id: 'm3', title: '商业目标看板', desc: '数据化你的野心。任务进度、财务指标与多维商业规划。', icon: Target, color: '#3b82f6', iconAnim: 'anim-icon-target', layoutClass: 'md:col-span-7 md:row-span-1' },
    { id: 'm4', title: '技能多维脑图', desc: '能力资源库可视化，明确核心壁垒与需要拓展的技能树。', icon: Network, color: '#a855f7', iconAnim: 'anim-icon-network', layoutClass: 'md:col-span-12 md:row-span-1 md:items-center' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* 粒子纸屑画布 */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />
      <style>{`
        .anim-container { animation: containerSpin 2.4s cubic-bezier(0.64,0.04,0.35,1) forwards; }
        .anim-tl { animation: animTL 2.4s cubic-bezier(0.64,0.04,0.35,1) forwards; }
        .anim-tr { animation: animTR 2.4s cubic-bezier(0.64,0.04,0.35,1) forwards; }
        .anim-bl { animation: animBL 2.4s cubic-bezier(0.64,0.04,0.35,1) forwards; }
        .anim-br { animation: animBR 2.4s cubic-bezier(0.64,0.04,0.35,1) forwards; }
        .text-reveal { animation: textReveal 2.4s cubic-bezier(0.16,1,0.3,1) forwards; }
        
        .core-exit { animation: fadeOutWrapper 0.5s ease-out forwards; }

        .card-spring { transition: transform 1.2s cubic-bezier(0.175,0.885,0.32,1.275), opacity 0.8s ease-out, filter 0.8s ease-out, box-shadow 0.3s ease; }
        .apple-glass-card {
          background: linear-gradient(160deg,rgba(40,40,40,0.5) 0%,rgba(15,15,15,0.7) 100%);
          box-shadow: inset 0 1px 1px 0 rgba(255,255,255,0.1), 0 25px 50px -12px rgba(0,0,0,0.5);
          border: 1px solid rgba(255,255,255,0.06);
          border-top-color: rgba(255,255,255,0.12);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }
        .liquid-glass-orb {
          background: linear-gradient(135deg,rgba(255,255,255,0.12) 0%,rgba(255,255,255,0.01) 100%);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transform-style: preserve-3d;
          border: 1px solid rgba(255,255,255,0.2);
          border-bottom-color: rgba(255,255,255,0.03);
          border-right-color: rgba(255,255,255,0.03);
          transition: transform 0.6s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.6s ease;
        }
        .group:hover .liquid-glass-orb { transform: translateY(-4px) scale(1.05); }
        @keyframes containerSpin { 0%{transform:rotate(0deg) scale(0.8)} 40%{transform:rotate(360deg) scale(0.8)} 75%{transform:rotate(765deg) scale(1.1)} 100%{transform:rotate(765deg) scale(1)} }
        
        @keyframes animTL { 0%{transform:translate(18px,18px) scale(0);border-radius:50%;background:#fff;box-shadow:0 0 40px #fff} 20%{transform:translate(-24px,-24px) scale(1.2);border-radius:50%;background:#fff} 40%{transform:translate(18px,18px) scale(0.5);border-radius:50%;background:#f43f5e} 70%{transform:translate(0,0) scale(1.1);border-radius:50%} 100%{transform:translate(0,0) scale(1);border-radius:100% 4px 4px 4px;background:#f43f5e} }
        @keyframes animTR { 0%{transform:translate(18px,18px) scale(0);border-radius:50%;background:#fff} 20%{transform:translate(60px,-24px) scale(1.2);border-radius:50%;background:#fff} 40%{transform:translate(18px,18px) scale(0.5);border-radius:50%;background:#f59e0b} 70%{transform:translate(36px,0) scale(1.1);border-radius:50%} 100%{transform:translate(36px,0) scale(1);border-radius:4px 100% 4px 4px;background:#f59e0b} }
        @keyframes animBL { 0%{transform:translate(18px,18px) scale(0);border-radius:50%;background:#fff} 20%{transform:translate(-24px,60px) scale(1.2);border-radius:50%;background:#fff} 40%{transform:translate(18px,18px) scale(0.5);border-radius:50%;background:#3b82f6} 70%{transform:translate(0,36px) scale(1.1);border-radius:50%} 100%{transform:translate(0,36px) scale(1);border-radius:4px 4px 4px 100%;background:#3b82f6} }
        @keyframes animBR { 0%{transform:translate(18px,18px) scale(0);border-radius:50%;background:#fff} 20%{transform:translate(60px,60px) scale(1.2);border-radius:50%;background:#fff} 40%{transform:translate(18px,18px) scale(0.5);border-radius:50%;background:#a855f7} 70%{transform:translate(36px,36px) scale(1.1);border-radius:50%} 100%{transform:translate(36px,36px) scale(1);border-radius:4px 4px 100% 4px;background:#a855f7} }
        
        @keyframes textReveal { 0%,65%{opacity:0;transform:translateY(30px) scale(0.9);filter:blur(10px)} 85%{opacity:1;transform:translateY(-5px) scale(1.02);filter:blur(0)} 100%{opacity:1;transform:translateY(0) scale(1);filter:blur(0)} }
        
        @keyframes fadeOutWrapper { 100% { opacity: 0; } }

        @keyframes iconFlame { 0%,100%{transform:scaleY(1) rotate(0deg);filter:drop-shadow(0 2px 4px rgba(244,63,94,0.5))} 50%{transform:scaleY(1.15) scaleX(0.95) rotate(4deg);filter:drop-shadow(0 8px 16px rgba(244,63,94,0.9))} }
        @keyframes iconBulb { 0%,100%{transform:translateY(0) scale(1);filter:drop-shadow(0 2px 4px rgba(245,158,11,0.4))} 50%{transform:translateY(-4px) scale(1.05);filter:drop-shadow(0 8px 25px rgba(245,158,11,1))} }
        @keyframes iconTarget { 0%,100%{transform:scale(1);filter:drop-shadow(0 2px 4px rgba(59,130,246,0.5))} 50%{transform:scale(1.15);filter:drop-shadow(0 0 18px rgba(59,130,246,0.9))} }
        @keyframes iconNetwork { 0%,100%{transform:translateY(0) rotate(0deg);filter:drop-shadow(0 2px 4px rgba(168,85,247,0.5))} 50%{transform:translateY(-5px) rotate(8deg);filter:drop-shadow(0 6px 15px rgba(168,85,247,0.8))} }
        .anim-icon-flame { animation: iconFlame 2.5s ease-in-out infinite; transform-origin: bottom center; }
        .anim-icon-bulb { animation: iconBulb 3s ease-in-out infinite; }
        .anim-icon-target { animation: iconTarget 2s ease-in-out infinite; }
        .anim-icon-network { animation: iconNetwork 4s ease-in-out infinite; }

        /* Animate-in utilities */
        @keyframes animateIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes zoomIn95 { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        @keyframes slideInFromBottom { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .animate-in { animation-duration: 0.3s; animation-timing-function: ease-out; animation-fill-mode: both; }
        .animate-in.fade-in { animation-name: fadeIn; }
        .animate-in.zoom-in-95 { animation-name: zoomIn95; }
        .animate-in.slide-in-from-bottom-3 { animation-name: slideInFromBottom; }
        .animate-in.slide-in-from-bottom-4 { animation-name: slideInFromBottom; }
        .animate-in.duration-200 { animation-duration: 0.2s; }
        .animate-in.duration-300 { animation-duration: 0.3s; }
        .animate-in.duration-500 { animation-duration: 0.5s; }

        /* Scrollbar hide */
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }

        /* Line clamp fallback */
        .line-clamp-4 { display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>

      <div className={`absolute w-[60vw] h-[60vw] rounded-full blur-[140px] transition-all duration-[1500ms] ease-out ${stage === 2 ? 'bg-emerald-500/10 top-[-10%] left-[-10%]' : 'bg-stone-500/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-50 opacity-50'}`} />
      <div className={`absolute w-[50vw] h-[50vw] rounded-full blur-[120px] transition-all duration-[1500ms] ease-out delay-200 ${stage === 2 ? 'bg-blue-500/10 bottom-[-10%] right-[-10%]' : 'opacity-0'}`} />


      {stage < 2 && (
        <div className={`absolute inset-0 flex flex-col items-center justify-center z-50 pointer-events-none ${stage === 1 ? 'core-exit' : ''}`}>
          <div className="flex flex-col items-center">
            <div className="relative w-[64px] h-[64px] anim-container">
              <div className="absolute w-[28px] h-[28px] shadow-lg shadow-rose-500/40 anim-tl" />
              <div className="absolute w-[28px] h-[28px] shadow-lg shadow-amber-500/40 anim-tr" />
              <div className="absolute w-[28px] h-[28px] shadow-lg shadow-blue-500/40 anim-bl" />
              <div className="absolute w-[28px] h-[28px] shadow-lg shadow-purple-500/40 anim-br" />
            </div>
            <div className="mt-8 text-reveal flex flex-col items-center">
              <h1 className="text-4xl md:text-5xl font-light tracking-[0.5em] text-stone-800 ml-[0.5em]">LIVING</h1>
              <p className="text-xs text-stone-500 tracking-[0.3em] mt-4 uppercase font-medium">Personal OS</p>
            </div>
          </div>
        </div>
      )}

      <div className={`relative z-10 w-full max-w-5xl flex flex-col items-center ${stage < 2 ? 'pointer-events-none' : ''}`}>
        <div className={`text-center mb-10 md:mb-16 transition-all duration-1000 delay-[600ms] ease-out ${stage === 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <h2 className="text-2xl md:text-3xl font-light tracking-[0.2em] text-stone-800 mb-5 flex items-center justify-center gap-4">
            <span className="w-6 h-6 grid grid-cols-2 gap-[2px] transform rotate-45 opacity-80">
              <span className="bg-rose-500 rounded-tl-full" />
              <span className="bg-amber-500 rounded-tr-full" />
              <span className="bg-blue-500 rounded-bl-full" />
              <span className="bg-purple-500 rounded-br-full" />
            </span>
            LIVING <span className="text-stone-500 font-bold ml-[-8px]">OS</span>
          </h2>
          <p className="text-stone-400 text-sm md:text-base max-w-xl mx-auto px-4 leading-relaxed">
            心智为核，灵感为翼，目标为锚，技能为基。<br />四大模块共同构建生命引擎。
          </p>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-12 auto-rows-fr gap-4 md:gap-5">
          {modules.map((mod, i) => (
            <button
              key={mod.id}
              onClick={() => onNavigate(mod.id)}
              className={`apple-glass-card card-spring group text-left p-5 md:p-6 rounded-3xl flex items-center gap-5 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${stage === 2 ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-8 blur-sm'} ${mod.layoutClass}`}
              style={{ transitionDelay: stage === 2 ? `${i * 100 + 100}ms` : '0ms' }}
            >
              <div className="absolute inset-0 rounded-3xl transition-opacity duration-500 opacity-0 group-hover:opacity-100" style={{ background: `radial-gradient(circle at ${mod.layoutClass.includes('flex-col') ? '50% 15%' : '15% 50%'}, ${mod.color}1A 0%, transparent 70%)` }} />
              <div className="liquid-glass-orb w-16 h-16 md:w-[72px] md:h-[72px] shrink-0 rounded-[1.1rem] flex items-center justify-center relative z-10" style={{ boxShadow: `inset 0 4px 6px -2px rgba(255,255,255,0.2), inset 0 -4px 6px -2px rgba(0,0,0,0.2), 0 12px 24px -6px ${mod.color}55` }}>
                <mod.icon className={`w-7 h-7 md:w-8 md:h-8 ${mod.iconAnim}`} style={{ color: mod.color }} />
              </div>
              <div className="flex-1 relative z-10">
                <h3 className="text-lg md:text-xl font-bold text-stone-800 mb-1.5 tracking-wide transition-transform duration-300 group-hover:translate-x-[3px]">{mod.title}</h3>
                <p className="text-stone-400 text-xs md:text-sm font-medium transition-transform duration-300 group-hover:translate-x-[2px]">{mod.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Sidebar ───────────────────────────────────────────────
function Sidebar({ currentView, onNavigate, isSidebarOpen, setIsSidebarOpen }) {
  const navItems = [
    { id: 'm1', label: '心智洗炼', icon: Flame, color: 'text-rose-600', bg: 'bg-rose-50' },
    { id: 'm2', label: '灵感与决策', icon: Lightbulb, color: 'text-amber-600', bg: 'bg-amber-50' },
    { id: 'm3', label: '商业目标看板', icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'm4', label: '技能树与脑图', icon: Network, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];
  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white/95 backdrop-blur-xl border-r border-stone-100 transform transition-transform duration-300 ease-in-out shadow-2xl ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="h-16 flex items-center justify-between px-6 border-b border-stone-50">
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition" onClick={() => onNavigate('landing')}>
          <div className="w-6 h-6 grid grid-cols-2 gap-[1px] transform rotate-45 mr-1">
            <span className="bg-rose-500 rounded-tl-full" /><span className="bg-amber-500 rounded-tr-full" />
            <span className="bg-blue-500 rounded-bl-full" /><span className="bg-purple-500 rounded-br-full" />
          </div>
          <span className="font-serif font-bold text-lg tracking-wider">LIVING OS</span>
        </div>
        <button className="text-stone-400 hover:text-stone-700 transition bg-stone-100 p-1.5 rounded-md" onClick={() => setIsSidebarOpen(false)}>
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="p-4 flex-1 space-y-2 mt-4">
        <div className="px-3 text-xs font-bold text-stone-400 uppercase tracking-widest mb-4">系统模块</div>
        {navItems.map(item => {
          const isActive = currentView === item.id;
          return (
            <button key={item.id} onClick={() => onNavigate(item.id)} className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? `${item.bg} ${item.color} shadow-sm` : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'}`}>
              <item.icon className="w-5 h-5" />{item.label}
            </button>
          );
        })}
      </div>
      <div className="p-4 border-t border-stone-50">
        <div className="flex items-center gap-3 px-3 py-2 bg-stone-50 rounded-xl">
          <div className="w-8 h-8 rounded-full bg-stone-200 overflow-hidden">
            <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix" alt="avatar" />
          </div>
          <div><p className="text-sm font-bold text-stone-800">Admin</p><p className="text-xs text-stone-500">状态：高度专注</p></div>
        </div>
      </div>
    </aside>
  );
}

// ── 模块一：心智洗炼 ────────────────────────────────────────
function Module1_Mindset({ posts, setPosts }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ title: '', trigger: '', shame: '', awe: '', courage: '', result: '' });
  const [readingPost, setReadingPost] = useState(null);

  const handleDelete = (id) => {
    setPosts(posts.filter(p => p.id !== id));
    if (readingPost && readingPost.id === id) setReadingPost(null);
  };

  const handleSubmitMindset = () => {
    const newPost = {
      id: Date.now(),
      date: new Date().toLocaleString('zh-CN', { hour12: false, month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      title: formData.title || '内心的觉察与洗炼',
      ...formData
    };
    setPosts([newPost, ...posts]);
    setIsModalOpen(false);
    setStep(1);
    setFormData({ title: '', trigger: '', shame: '', awe: '', courage: '', result: '' });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 bg-[#F4F6F0] min-h-full rounded-[2.5rem] relative overflow-hidden animate-in fade-in duration-500">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#E8EDE1] rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-20 -left-20 w-80 h-80 bg-[#E8EDE1] rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
        <div>
          <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-2xl shadow-[0_4px_0_0_#DCE2D5] mb-4">
            <Flame className="w-6 h-6 text-[#798C6B]" />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#2C3325] mb-2 tracking-wide">心智记录夹</h1>
          <p className="text-[#6D7A61] font-medium">清理情绪垃圾，保持觉察。命由我作，福自己求。</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#798C6B] text-white font-bold tracking-wide transition-all shadow-[0_6px_0_0_#5A6B4E] hover:shadow-[0_4px_0_0_#5A6B4E] hover:translate-y-[2px] active:shadow-none active:translate-y-[6px]">
          <Plus className="w-5 h-5" /> 开始洗炼
        </button>
      </div>

      <div className="space-y-8 relative z-10">
        {posts.map(post => (
          <MindsetPostCard key={post.id} post={post} onDelete={() => handleDelete(post.id)} onRead={() => setReadingPost(post)} />
        ))}
        {posts.length === 0 && (
          <div className="text-center py-20 text-[#A1AD97]">
            <Flame className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>此地清净。暂无妄念记录。</p>
          </div>
        )}
      </div>

      {readingPost && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-[#F4F6F0]/90 backdrop-blur-md p-4 animate-in zoom-in-95 duration-300" onClick={() => setReadingPost(null)}>
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-[#E8EDE1] p-8 md:p-12 relative scrollbar-hide" onClick={e => e.stopPropagation()}>
            <button onClick={() => setReadingPost(null)} className="absolute top-8 right-8 p-2 text-[#A1AD97] hover:text-[#798C6B] bg-[#F4F6F0] rounded-full transition-colors"><X className="w-5 h-5" /></button>
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#798C6B] bg-[#F4F6F0] px-3 py-1.5 rounded-xl border border-[#E8EDE1] mb-6"><Flame className="w-3.5 h-3.5" /> 觉察归档</span>
              <h2 className="text-3xl font-serif font-bold text-[#2C3325] leading-tight mb-4">{readingPost.title}</h2>
              <p className="text-[#A1AD97] font-medium">{readingPost.date}</p>
            </div>
            <div className="space-y-10 relative before:absolute before:inset-y-0 before:left-4 before:w-0.5 before:bg-[#F4F6F0]">
              <div className="relative pl-12">
                <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-[#FFF0F0] text-[#E06C6C] flex items-center justify-center shadow-sm"><Flame className="w-4 h-4" /></div>
                <h4 className="text-sm font-bold text-[#E06C6C] mb-2 uppercase tracking-widest">妄念起</h4>
                <p className="text-[#6D7A61] leading-relaxed text-lg line-through decoration-[#FAD4D4] decoration-2">{readingPost.trigger}</p>
              </div>
              {(readingPost.shame || readingPost.awe || readingPost.courage) && (
                <div className="relative pl-12 space-y-6">
                  <div className="absolute left-[14px] top-2 w-1.5 h-1.5 rounded-full bg-[#DCE2D5]" />
                  {readingPost.shame && <div><h4 className="text-xs font-bold text-[#A1AD97] mb-1">发耻心</h4><p className="text-[#6D7A61] leading-relaxed">{readingPost.shame}</p></div>}
                  {readingPost.awe && <div><h4 className="text-xs font-bold text-[#A1AD97] mb-1">发畏心</h4><p className="text-[#6D7A61] leading-relaxed">{readingPost.awe}</p></div>}
                  {readingPost.courage && <div><h4 className="text-xs font-bold text-[#A1AD97] mb-1">发勇心</h4><p className="text-[#6D7A61] leading-relaxed">{readingPost.courage}</p></div>}
                </div>
              )}
              <div className="relative pl-12">
                <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-[#F0F6EB] text-[#6CA847] flex items-center justify-center shadow-sm"><CheckCircle2 className="w-4 h-4" /></div>
                <h4 className="text-sm font-bold text-[#6CA847] mb-2 uppercase tracking-widest">善念生</h4>
                <p className="text-[#2C3325] font-bold leading-relaxed text-xl">{readingPost.result}</p>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-[#F4F6F0] flex justify-center">
              <button onClick={() => handleDelete(readingPost.id)} className="flex items-center gap-2 text-sm font-bold text-[#E06C6C] hover:bg-[#FFF0F0] px-4 py-2 rounded-xl transition-colors"><Trash2 className="w-4 h-4" /> 彻底销毁此妄念</button>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <MindsetWizardModal
          onClose={() => { setIsModalOpen(false); setStep(1); setFormData({ title: '', trigger: '', shame: '', awe: '', courage: '', result: '' }); }}
          step={step} setStep={setStep}
          formData={formData} setFormData={setFormData}
          onSubmit={handleSubmitMindset}
        />
      )}
    </div>
  );
}

function MindsetPostCard({ post, onDelete, onRead }) {
  return (
    <article onClick={onRead} className="bg-white rounded-[2rem] p-6 md:p-8 shadow-[0_10px_0_0_#DCE2D5,_0_15px_30px_rgba(0,0,0,0.03)] border-2 border-[#F0F4EC] group cursor-pointer hover:border-[#DCE2D5] hover:shadow-[0_6px_0_0_#DCE2D5,_0_15px_30px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-1">
      <div className="flex justify-between items-start mb-6">
        <span className="flex items-center gap-1.5 text-xs font-bold text-[#798C6B] bg-[#F4F6F0] px-3 py-1.5 rounded-xl border border-[#E8EDE1]"><Flame className="w-3.5 h-3.5" /> 心智洗炼</span>
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-[#A1AD97] bg-[#F4F6F0] px-3 py-1.5 rounded-xl">{post.date}</span>
          <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-1.5 text-[#DCE2D5] hover:text-[#E06C6C] hover:bg-[#FFF0F0] rounded-lg transition-colors opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></button>
        </div>
      </div>
      <h3 className="text-xl font-bold font-serif mb-4 text-[#2C3325] group-hover:text-[#798C6B] transition-colors">{post.title}</h3>
      <div className="flex items-center gap-4">
        <div className="flex-1 bg-[#FAFBFA] rounded-xl p-4 border border-[#F4F6F0] truncate"><span className="text-xs text-[#E06C6C] mr-2 font-bold">妄</span><span className="text-[#A1AD97] text-sm line-through decoration-[#FAD4D4]">{post.trigger}</span></div>
        <ArrowRight className="w-5 h-5 text-[#DCE2D5] shrink-0" />
        <div className="flex-1 bg-[#F0F6EB] rounded-xl p-4 border border-[#DCEFD0] truncate"><span className="text-xs text-[#6CA847] mr-2 font-bold">善</span><span className="text-[#2C3325] text-sm font-medium">{post.result}</span></div>
      </div>
    </article>
  );
}

function MindsetWizardModal({ onClose, step, setStep, formData, setFormData, onSubmit }) {
  const stepsConfig = [
    { id: 0, title: '记录标题', desc: '给这次洗炼起一个名字', field: 'title', icon: BookOpen, placeholder: '简短描述这次事件...' },
    { id: 1, title: '起心动念', desc: '发生了什么？记录最真实的负面反应', field: 'trigger', icon: Flame, placeholder: '在此输入最真实的想法...' },
    { id: 2, title: '发耻心', desc: '这个念头丢人吗？拷问良知', field: 'shame', icon: Eye, placeholder: '反思这个念头...' },
    { id: 3, title: '发畏心', desc: '任其发展有什么恶果？敬畏因果', field: 'awe', icon: AlertCircle, placeholder: '思考因果...' },
    { id: 4, title: '发勇心', desc: '你有勇气现在就斩断它吗？', field: 'courage', icon: Sword, placeholder: '立下誓愿...' },
    { id: 5, title: '善念生', desc: '全新的光明之念与行动', field: 'result', icon: CheckCircle2, placeholder: '记录善念与行动...' }
  ];
  const currentConfig = stepsConfig[step - 1];
  const totalSteps = stepsConfig.length;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2C3325]/40 backdrop-blur-md p-4 animate-in fade-in" onKeyDown={e => e.key === 'Escape' && onClose()} tabIndex={-1} ref={el => el && el.focus()}>
      <div className="bg-[#FAFBFA] w-full max-w-2xl rounded-[2.5rem] shadow-2xl p-8 md:p-10 relative border-4 border-white">
        <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#A1AD97] shadow-sm hover:text-[#798C6B]"><X className="w-5 h-5" /></button>
        <div className="flex gap-2 mb-8">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} className={`h-2 flex-1 rounded-full transition-all duration-300 ${i < step ? 'bg-[#798C6B]' : 'bg-[#E8EDE1]'}`} />
          ))}
        </div>
        <div className="mb-8 text-center flex flex-col items-center">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-[0_4px_0_0_#DCE2D5] flex items-center justify-center mb-4">
            <currentConfig.icon className="w-8 h-8 text-[#798C6B]" />
          </div>
          <h2 className="text-2xl font-bold text-[#2C3325]">{currentConfig.title}</h2>
          <p className="text-[#6D7A61] mt-2 font-medium">{currentConfig.desc}</p>
        </div>
        {step === 1 ? (
          <input
            autoFocus
            value={formData[currentConfig.field]}
            onChange={(e) => setFormData({ ...formData, [currentConfig.field]: e.target.value })}
            placeholder={currentConfig.placeholder}
            className="w-full text-xl bg-white border-2 border-[#E8EDE1] rounded-[1.5rem] p-6 focus:border-[#798C6B] focus:ring-0 outline-none shadow-inner text-[#2C3325]"
          />
        ) : (
          <textarea
            autoFocus
            value={formData[currentConfig.field]}
            onChange={(e) => setFormData({ ...formData, [currentConfig.field]: e.target.value })}
            placeholder={currentConfig.placeholder}
            className="w-full min-h-[160px] text-lg bg-white border-2 border-[#E8EDE1] rounded-[1.5rem] p-6 focus:border-[#798C6B] focus:ring-0 outline-none resize-none shadow-inner text-[#2C3325]"
          />
        )}
        <div className="mt-8 flex justify-between items-center">
          <button onClick={() => step > 1 && setStep(step - 1)} className={`font-bold text-[#A1AD97] hover:text-[#798C6B] ${step === 1 ? 'invisible' : ''}`}>返回</button>
          <button onClick={() => step < totalSteps ? setStep(step + 1) : onSubmit()} disabled={step === 1 && !formData[currentConfig.field]} className="px-8 py-3.5 rounded-2xl bg-[#798C6B] text-white font-bold tracking-wide shadow-[0_6px_0_0_#5A6B4E] hover:shadow-[0_4px_0_0_#5A6B4E] hover:translate-y-[2px] active:shadow-none active:translate-y-[6px] transition-all disabled:opacity-50 disabled:cursor-not-allowed">
            {step === totalSteps ? '完成洗炼' : '下一步'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── 模块二：灵感与决策 ──────────────────────────────────────
function Module2_Ideas({ ideas, setIdeas }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ type: '机会', title: '', content: '', tags: '' });
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [filter, setFilter] = useState('全部');

  const handleDelete = (id) => {
    setIdeas(ideas.filter(idea => idea.id !== id));
    if (selectedIdea && selectedIdea.id === id) setSelectedIdea(null);
  };

  const handleAddIdea = () => {
    if (!formData.title || !formData.content) return;
    const colors = ['bg-[#FEF9E6]', 'bg-[#FDF2F2]', 'bg-[#F0F7F9]', 'bg-[#F5F2F9]'];
    const newIdea = {
      id: Date.now(),
      ...formData,
      tags: formData.tags.split(' ').filter(t => t.trim() !== ''),
      date: '刚刚',
      color: colors[Math.floor(Math.random() * colors.length)]
    };
    setIdeas([newIdea, ...ideas]);
    setIsModalOpen(false);
    setFormData({ type: '机会', title: '', content: '', tags: '' });
  };

  const types = ['全部', '机会', '决策', '新项目', '顿悟'];
  const filtered = filter === '全部' ? ideas : ideas.filter(i => i.type === filter);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 animate-in fade-in duration-500 relative">
      <div className="flex justify-between items-end mb-8 border-b-2 border-stone-100 pb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-800 mb-2">灵感与决断流</h1>
          <p className="text-stone-500 font-medium">捕捉商业直觉，像便签一样贴满你的思维墙。</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold shadow-lg shadow-stone-200 transition-all hover:-translate-y-1 active:translate-y-0">
          <Edit3 className="w-5 h-5" /> 记一笔
        </button>
      </div>

      {/* 筛选标签 */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${filter === t ? 'bg-stone-900 text-white shadow-md' : 'bg-white text-stone-500 border border-stone-200 hover:bg-stone-50'}`}>{t}</button>
        ))}
        <span className="ml-auto text-xs text-stone-400 self-center">{filtered.length} 条记录</span>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {filtered.map((idea, index) => (
          <div
            key={idea.id}
            onClick={() => setSelectedIdea(idea)}
            className={`break-inside-avoid relative ${idea.color} rounded-2xl p-7 shadow-sm border border-stone-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer`}
            style={{ transform: `rotate(${index % 2 === 0 ? '1deg' : '-1deg'})` }}
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-6 bg-white/60 backdrop-blur-sm shadow-sm border border-white/40 transform -rotate-2" />
            <button onClick={(e) => { e.stopPropagation(); handleDelete(idea.id); }} className="absolute top-4 right-4 p-1.5 text-stone-300 hover:text-rose-500 hover:bg-white/50 rounded-full transition-colors opacity-0 group-hover:opacity-100 z-20"><Trash2 className="w-4 h-4" /></button>
            <div className="flex justify-between items-center mb-5 relative z-10 pt-2 pr-6">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/60 text-stone-700 shadow-sm backdrop-blur-md">{idea.type}</span>
              <span className="text-xs font-medium text-stone-400 font-serif italic">{idea.date}</span>
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-3 leading-snug group-hover:text-amber-600 transition-colors">{idea.title}</h3>
            <p className="text-stone-600 text-sm leading-relaxed mb-6 line-clamp-4">{idea.content}</p>
            <div className="flex flex-wrap gap-2">
              {idea.tags.map(tag => <span key={tag} className="text-xs font-medium text-stone-500 before:content-['#'] before:mr-0.5">{tag}</span>)}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 text-center py-20 text-stone-400">
            <Lightbulb className="w-12 h-12 mx-auto mb-4 opacity-30" /><p>暂无此类记录</p>
          </div>
        )}
      </div>

      {selectedIdea && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-stone-900/40 backdrop-blur-sm p-4 animate-in fade-in" onClick={() => setSelectedIdea(null)}>
          <div className={`${selectedIdea.color} w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl p-8 md:p-12 relative border border-stone-200 scrollbar-hide`} onClick={e => e.stopPropagation()}>
            <div className="absolute top-0 right-10 w-20 h-32 bg-white/20 -skew-x-12 transform pointer-events-none" />
            <button onClick={() => setSelectedIdea(null)} className="absolute top-6 right-6 p-2 bg-white/40 hover:bg-white/80 rounded-full text-stone-600 transition-colors"><X className="w-5 h-5" /></button>
            <div className="flex items-center gap-3 mb-6 pt-4">
              <span className="text-sm font-bold px-4 py-1.5 rounded-full bg-stone-800 text-white shadow-md">{selectedIdea.type}</span>
              <span className="text-sm font-medium text-stone-500 font-serif italic">{selectedIdea.date}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6 leading-tight">{selectedIdea.title}</h2>
            <div className="text-stone-700 text-lg leading-[2.5rem] bg-[linear-gradient(transparent_39px,rgba(0,0,0,0.05)_40px)] bg-[length:100%_40px] pt-1 pb-10 min-h-[200px] whitespace-pre-wrap">{selectedIdea.content}</div>
            <div className="mt-8 flex justify-between items-center pt-6 border-t border-stone-200/50">
              <div className="flex flex-wrap gap-2">{selectedIdea.tags.map(tag => <span key={tag} className="text-sm font-bold text-stone-500 bg-white/50 px-3 py-1 rounded-lg">#{tag}</span>)}</div>
              <button onClick={() => handleDelete(selectedIdea.id)} className="p-2 text-stone-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"><Trash2 className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/20 backdrop-blur-sm p-4 animate-in fade-in" onClick={() => setIsModalOpen(false)}>
          <div className="bg-[#FEFAF6] w-full max-w-lg rounded-3xl shadow-2xl p-8 relative transform rotate-1 border border-stone-200" onClick={e => e.stopPropagation()}>
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/50 backdrop-blur-md shadow-sm border border-white/40 transform -rotate-2" />
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-stone-400 hover:text-stone-700 transition-colors"><X className="w-5 h-5" /></button>
            <h2 className="text-2xl font-serif font-bold text-stone-800 mb-6 flex items-center gap-2"><Lightbulb className="w-6 h-6 text-amber-500" /> 捕获灵感</h2>
            <div className="space-y-5">
              <div className="flex gap-2 flex-wrap">
                {['机会', '决策', '新项目', '顿悟'].map(type => (
                  <button key={type} onClick={() => setFormData({ ...formData, type })} className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${formData.type === type ? 'bg-stone-800 text-white shadow-md' : 'bg-white text-stone-500 border border-stone-200 hover:bg-stone-50'}`}>{type}</button>
                ))}
              </div>
              <input autoFocus type="text" placeholder="一句话概括你的想法..." value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full text-xl font-bold bg-transparent border-0 border-b-2 border-stone-200 focus:border-amber-400 focus:ring-0 outline-none px-2 py-2 text-stone-800 placeholder:text-stone-300" />
              <textarea placeholder="详细记录当时的直觉与背景..." value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} className="w-full min-h-[120px] bg-white border border-stone-200 rounded-xl p-4 text-stone-700 text-sm focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none resize-none" />
              <input type="text" placeholder="添加标签 (用空格分隔)..." value={formData.tags} onChange={e => setFormData({ ...formData, tags: e.target.value })} className="w-full text-sm bg-transparent border-0 border-b-2 border-stone-200 focus:border-amber-400 focus:ring-0 outline-none px-2 py-2 text-stone-600 placeholder:text-stone-400" />
              <button onClick={handleAddIdea} disabled={!formData.title || !formData.content} className="w-full py-3.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-bold shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed active:translate-y-1">贴到思维墙上</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── 模块三：看板 ─────────────────────────────────────────────
function Module3_Dashboard({ tasks, setTasks, globalStats }) {
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskStatus, setNewTaskStatus] = useState('todo');
  const [isFullKanbanView, setIsFullKanbanView] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [terminalConfig, setTerminalConfig] = useState({ nodeAlias: 'LIVING_OS_CORE_01', syncRate: 80, deepFocus: true });
  const [draggedTask, setDraggedTask] = useState(null);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed, status: t.status === 'done' ? 'todo' : 'done' } : t));
  };

  const handleAddTask = () => {
    if (!newTaskText.trim()) return;
    const colors = ['cyan', 'fuchsia', 'amber', 'emerald'];
    setTasks([...tasks, { id: Date.now(), text: newTaskText, completed: newTaskStatus === 'done', color: colors[Math.floor(Math.random() * colors.length)], status: newTaskStatus }]);
    setNewTaskText(''); setNewTaskStatus('todo'); setIsTaskModalOpen(false);
  };

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  const moveTask = (id, newStatus) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus, completed: newStatus === 'done' } : t));
  };

  const handleDragOver = (e, status) => { e.preventDefault(); };
  const handleDrop = (e, status) => { e.preventDefault(); if (draggedTask) { moveTask(draggedTask, status); setDraggedTask(null); } };

  const todoTasks = tasks.filter(t => t.status === 'todo');
  const inprogressTasks = tasks.filter(t => t.status === 'inprogress');
  const doneTasks = tasks.filter(t => t.status === 'done');

  const colorMap = {
    cyan: { border: 'border-l-cyan-400', text: 'text-blue-600', bg: 'bg-blue-500/10', badge: 'bg-blue-500/10 text-blue-600 border-blue-400/20' },
    fuchsia: { border: 'border-l-fuchsia-400', text: 'text-fuchsia-400', bg: 'bg-fuchsia-500/10', badge: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20' },
    amber: { border: 'border-l-amber-400', text: 'text-amber-400', bg: 'bg-amber-500/10', badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
    emerald: { border: 'border-l-emerald-400', text: 'text-emerald-400', bg: 'bg-emerald-500/10', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  };

  const KanbanCard = ({ task }) => (
    <div
      draggable
      onDragStart={() => setDraggedTask(task.id)}
      onDragEnd={() => setDraggedTask(null)}
      className={`bg-stone-50/80 backdrop-blur-md p-4 rounded-2xl border-l-2 ${colorMap[task.color]?.border || 'border-l-cyan-400'} border border-stone-200 hover:border-stone-300 transition-colors group cursor-grab active:cursor-grabbing shadow-lg`}
    >
      <p className="text-stone-700 mb-3 text-sm leading-relaxed">{task.text}</p>
      <div className="flex justify-between items-center">
        <span className={`text-xs px-2 py-1 rounded border ${colorMap[task.color]?.badge || ''}`}>T-{String(task.id).slice(-4)}</span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {task.status !== 'todo' && <button onClick={() => moveTask(task.id, 'todo')} className="p-1.5 bg-white hover:bg-stone-200 text-stone-600 rounded-lg text-xs" title="移至待办">待</button>}
          {task.status !== 'inprogress' && <button onClick={() => moveTask(task.id, 'inprogress')} className="p-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 rounded-lg text-xs" title="移至进行中">进</button>}
          {task.status !== 'done' && <button onClick={() => moveTask(task.id, 'done')} className="p-1.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-lg" title="完成"><CheckCircle2 className="w-3.5 h-3.5" /></button>}
          <button onClick={() => deleteTask(task.id)} className="p-1.5 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
        </div>
      </div>
    </div>
  );

  if (isFullKanbanView) {
    return (
      <div className="max-w-full mx-auto bg-white min-h-full rounded-[2rem] p-6 md:p-8 text-stone-800 shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300 border border-stone-200 flex flex-col">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="flex justify-between items-center mb-8 relative z-10 border-b border-stone-200 pb-6">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsFullKanbanView(false)} className="p-2 bg-stone-50/50 hover:bg-white rounded-xl text-stone-500 hover:text-stone-800 transition-colors"><ChevronRight className="w-5 h-5 transform rotate-180" /></button>
            <div>
              <h1 className="text-2xl font-bold text-stone-800 flex items-center gap-3"><LayoutDashboard className="w-6 h-6 text-blue-600" /> Sprint 完整序列板</h1>
              <p className="text-stone-500 text-sm mt-1">拖拽卡片可在状态列间移动</p>
            </div>
          </div>
          <button onClick={() => setIsTaskModalOpen(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-stone-800 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-[0_0_15px_rgba(59,130,246,0.4)]"><Plus className="w-4 h-4" /> 录入新指令</button>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 overflow-hidden pb-4">
          {[
            { key: 'todo', label: '待执行', color: 'text-blue-600', dot: 'bg-cyan-400', items: todoTasks },
            { key: 'inprogress', label: '核心演算中', color: 'text-amber-400', dot: 'bg-amber-400', items: inprogressTasks },
            { key: 'done', label: '已归档', color: 'text-emerald-400', dot: 'bg-emerald-400', items: doneTasks },
          ].map(col => (
            <div key={col.key} className="flex flex-col bg-stone-50/60 rounded-3xl border border-stone-200/50 p-5 overflow-hidden" onDragOver={(e) => handleDragOver(e, col.key)} onDrop={(e) => handleDrop(e, col.key)}>
              <div className="flex justify-between items-center mb-4 border-b border-stone-200/50 pb-3">
                <h3 className={`font-bold text-lg ${col.color} flex items-center gap-2`}><div className={`w-2 h-2 rounded-full ${col.dot} animate-pulse`} />{col.label}</h3>
                <span className="bg-stone-50 text-stone-600 text-xs font-bold px-2.5 py-1 rounded-lg">{col.items.length}</span>
              </div>
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-hide">
                {col.items.map(task => <KanbanCard key={task.id} task={task} />)}
                {col.items.length === 0 && <div className="text-center py-10 text-stone-400 border-2 border-dashed border-stone-200 rounded-2xl text-sm">拖拽任务到此处</div>}
              </div>
            </div>
          ))}
        </div>

        {isTaskModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-md p-4 animate-in fade-in" onClick={() => setIsTaskModalOpen(false)}>
            <div className="bg-stone-50 w-full max-w-md rounded-2xl border border-blue-400/30 p-8 shadow-[0_0_50px_rgba(59,130,246,0.2)] relative" onClick={e => e.stopPropagation()}>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
              <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2"><Zap className="w-5 h-5 text-blue-600" /> 注入冲刺序列</h2>
              <input autoFocus type="text" placeholder="描述目标任务..." value={newTaskText} onChange={e => setNewTaskText(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddTask()} className="w-full bg-white border border-stone-200 text-stone-800 rounded-xl p-4 mb-4 focus:border-cyan-400 outline-none placeholder:text-stone-500 font-mono" />
              <div className="flex gap-2 mb-6">
                {[{ k: 'todo', l: '待执行' }, { k: 'inprogress', l: '进行中' }, { k: 'done', l: '已完成' }].map(s => (
                  <button key={s.k} onClick={() => setNewTaskStatus(s.k)} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all border ${newTaskStatus === s.k ? 'bg-blue-600 border-blue-400 text-stone-800' : 'bg-stone-50 border-stone-200 text-stone-500 hover:border-stone-300'}`}>{s.l}</button>
                ))}
              </div>
              <div className="flex gap-3 justify-end">
                <button onClick={() => setIsTaskModalOpen(false)} className="px-5 py-2 text-stone-500 hover:text-stone-800 text-sm">取消</button>
                <button onClick={handleAddTask} disabled={!newTaskText.trim()} className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-stone-800 rounded-lg text-sm font-bold">确认录入</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 数据大屏视图
  return (
    <div className="max-w-full mx-auto bg-white min-h-full rounded-[2rem] p-6 md:p-10 text-stone-800 shadow-2xl relative overflow-hidden animate-in fade-in duration-500 border border-stone-200">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-fuchsia-900/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-2 tracking-tight flex items-center gap-3"><Target className="w-8 h-8 text-blue-600" /> 指挥看板 <span className="text-xs bg-blue-500/20 text-blue-700 px-2 py-1 rounded border border-blue-400/30 uppercase tracking-widest ml-2">Live</span></h1>
          <p className="text-stone-500">系统级数据联动，冷酷的数字与进度反馈。</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setIsTaskModalOpen(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-stone-800 px-4 py-2.5 rounded-xl text-sm font-bold transition-all shadow-[0_0_15px_rgba(59,130,246,0.4)]"><Plus className="w-4 h-4" /> 新建任务</button>
          <button onClick={() => setIsSettingsOpen(true)} className="text-blue-600 hover:text-blue-700 bg-blue-50/50 px-4 py-2.5 rounded-xl border border-blue-200 flex items-center gap-2 transition-all hover:bg-blue-100/50"><Settings className="w-4 h-4" /> 配置</button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8 relative z-10">
        {[
          { label: '系统记录总数', value: globalStats.ideasCount + globalStats.mindsetCount + tasks.length, icon: Database, color: 'text-emerald-400' },
          { label: '灵感与决断', value: globalStats.ideasCount, icon: Briefcase, color: 'text-blue-600' },
          { label: '心智洗炼次数', value: globalStats.mindsetCount, icon: Zap, color: 'text-amber-400' },
          { label: '冲刺完成率', value: tasks.length ? Math.round((doneTasks.length / tasks.length) * 100) + '%' : '0%', icon: Activity, color: 'text-fuchsia-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-stone-50/80 backdrop-blur-md p-5 rounded-2xl border border-stone-200/50 group hover:border-stone-300 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-medium text-stone-500 uppercase tracking-wider leading-tight">{stat.label}</span>
              <stat.icon className={`w-5 h-5 ${stat.color} opacity-80 group-hover:opacity-100`} />
            </div>
            <div className="text-3xl font-bold text-stone-800 font-mono">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        <div className="lg:col-span-2 bg-stone-50/80 backdrop-blur-md rounded-3xl p-8 border border-stone-200/50 shadow-2xl">
          <h3 className="font-bold text-lg mb-8 flex items-center gap-3 text-stone-800 uppercase tracking-wider"><div className="w-2 h-6 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]" />主线进程图谱</h3>
          <div className="space-y-8">
            <ProgressBar title="当前 Sprint 冲刺进度" progress={tasks.length ? Math.round((doneTasks.length / tasks.length) * 100) : 0} color="bg-blue-500" desc={`已完成 ${doneTasks.length} 个，共 ${tasks.length} 个指令。`} />
            <ProgressBar title="个人超级OS系统开发" progress={65} color="bg-fuchsia-500" desc="核心模块解耦完成，进入 UI 重构阶段。" />
            <ProgressBar title="内容营销与播客建设" progress={20} color="bg-amber-500" desc="方向已定，待采购设备。" />
          </div>
          <div className="mt-10 border-t border-stone-200 pt-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium text-stone-500 uppercase">系统活跃度走势 (30 Days)</span>
              <span className="text-xs text-emerald-400 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +12.4%</span>
            </div>
            <div className="relative w-full h-32 bg-stone-100/50 rounded-xl overflow-hidden border border-stone-200/50">
              <div className="absolute inset-0 flex flex-col justify-between py-2 opacity-10 pointer-events-none">
                <div className="w-full h-px bg-cyan-100" /><div className="w-full h-px bg-cyan-100" /><div className="w-full h-px bg-cyan-100" />
              </div>
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgb(59,130,246)" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="rgb(59,130,246)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,80 C10,75 15,60 25,55 C35,50 40,65 50,40 C60,15 65,30 75,25 C85,20 90,35 100,20" fill="none" stroke="rgb(59,130,246)" strokeWidth="1.5" strokeDasharray="4 2" className="animate-[dash_10s_linear_infinite]" />
                <path d="M0,80 C10,75 15,60 25,55 C35,50 40,65 50,40 C60,15 65,30 75,25 C85,20 90,35 100,20 L100,100 L0,100 Z" fill="url(#areaGrad)" />
                <circle cx="50" cy="40" r="2" fill="#fff" className="animate-pulse" />
                <circle cx="100" cy="20" r="2" fill="#fff" className="animate-pulse" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-stone-200/80 shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] relative overflow-hidden group flex flex-col">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.15),transparent_50%)] pointer-events-none" />
          <div className="absolute -top-[50%] -right-[50%] w-[200%] h-[200%] border border-blue-400/10 rounded-full animate-[spin_10s_linear_infinite] pointer-events-none" />
          <div className="flex justify-between items-center mb-6 relative z-10">
            <h3 className="font-bold text-lg flex items-center gap-2 text-blue-600"><CheckCircle className="w-5 h-5" /> Sprint 序列</h3>
            <span className="text-xs text-stone-500 bg-stone-50 px-2 py-1 rounded">{doneTasks.length} / {tasks.length}</span>
          </div>
          <div className="space-y-3 relative z-10 flex-1 overflow-y-auto pr-1 scrollbar-hide">
            {tasks.map(task => (
              <div key={task.id} className={`p-3 rounded-xl border flex items-start gap-3 transition-all group/task ${task.status === 'done' ? 'bg-stone-100/40 border-stone-200 opacity-50' : `bg-stone-100/80 border-l-2 ${colorMap[task.color]?.border || 'border-l-cyan-400'} border-t border-t-slate-800 border-b border-b-slate-800 border-r border-r-slate-800 hover:bg-stone-50/80`}`}>
                <div onClick={() => toggleTask(task.id)} className={`mt-1 w-4 h-4 rounded-full flex-shrink-0 cursor-pointer flex items-center justify-center transition-all ${task.status === 'done' ? 'bg-stone-200' : `border-2 ${colorMap[task.color]?.border.replace('border-l-', 'border-')} animate-pulse`}`}>{task.status === 'done' && <CheckCircle2 className="w-3 h-3 text-slate-900" />}</div>
                <span className={`text-sm flex-1 transition-all ${task.status === 'done' ? 'text-stone-500 line-through' : 'text-stone-700'}`}>{task.text}</span>
                <button onClick={() => deleteTask(task.id)} className="text-stone-500 hover:text-rose-500 opacity-0 group-hover/task:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
              </div>
            ))}
            {tasks.length === 0 && <div className="text-center text-stone-500 py-10 text-sm">暂无活跃冲刺指令</div>}
          </div>
          <button onClick={() => setIsFullKanbanView(true)} className="mt-6 relative z-10 w-full py-3 bg-blue-50/30 hover:bg-blue-100/50 border border-blue-200/50 rounded-xl text-blue-600 text-sm font-bold uppercase tracking-widest transition-all">进入完整看板</button>
        </div>
      </div>

      {isTaskModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-md p-4 animate-in fade-in" onClick={() => setIsTaskModalOpen(false)}>
          <div className="bg-stone-50 w-full max-w-md rounded-2xl border border-blue-400/30 p-8 shadow-[0_0_50px_rgba(59,130,246,0.2)] relative" onClick={e => e.stopPropagation()}>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2"><Zap className="w-5 h-5 text-blue-600" /> 注入冲刺序列</h2>
            <input autoFocus type="text" placeholder="描述目标任务..." value={newTaskText} onChange={e => setNewTaskText(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddTask()} className="w-full bg-white border border-stone-200 text-stone-800 rounded-xl p-4 mb-4 focus:border-cyan-400 outline-none placeholder:text-stone-500 font-mono" />
            <div className="flex gap-2 mb-6">
              {[{ k: 'todo', l: '待执行' }, { k: 'inprogress', l: '进行中' }, { k: 'done', l: '已完成' }].map(s => (
                <button key={s.k} onClick={() => setNewTaskStatus(s.k)} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all border ${newTaskStatus === s.k ? 'bg-blue-600 border-blue-400 text-stone-800' : 'bg-stone-50 border-stone-200 text-stone-500 hover:border-stone-300'}`}>{s.l}</button>
              ))}
            </div>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setIsTaskModalOpen(false)} className="px-5 py-2 text-stone-500 hover:text-stone-800 text-sm">取消</button>
              <button onClick={handleAddTask} disabled={!newTaskText.trim()} className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-stone-800 rounded-lg text-sm font-bold">确认录入</button>
            </div>
          </div>
        </div>
      )}

      {isSettingsOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-white/90 backdrop-blur-md p-4 animate-in zoom-in-95 duration-200" onClick={() => setIsSettingsOpen(false)}>
          <div className="bg-stone-50 w-full max-w-lg rounded-2xl border border-blue-100 shadow-[0_0_60px_rgba(59,130,246,0.15)] relative overflow-hidden p-8" onClick={e => e.stopPropagation()}>
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-blue-400 opacity-50" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-blue-400 opacity-50" />
            <div className="absolute top-0 left-0 right-0 h-1 bg-[repeating-linear-gradient(90deg,transparent,transparent_4px,rgba(59,130,246,0.3)_4px,rgba(59,130,246,0.3)_8px)]" />
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-xl font-bold text-blue-600 flex items-center gap-2 uppercase tracking-widest font-mono"><Settings className="w-5 h-5 animate-[spin_4s_linear_infinite]" /> 终端参数覆写</h2>
                <p className="text-stone-400 text-xs font-mono mt-2">&gt; SYSTEM_OVERRIDE_ENABLED</p>
              </div>
              <button onClick={() => setIsSettingsOpen(false)} className="text-stone-400 hover:text-rose-400 transition-colors"><X className="w-6 h-6" /></button>
            </div>
            <div className="space-y-6">
              <div>
                <label className="text-xs text-stone-8000 font-mono mb-2 block">&gt; SYS.NODE_ALIAS_ID</label>
                <input type="text" value={terminalConfig.nodeAlias} onChange={(e) => setTerminalConfig({ ...terminalConfig, nodeAlias: e.target.value })} className="w-full bg-stone-50 border border-blue-100/50 text-stone-800 rounded-lg p-3 text-sm focus:border-cyan-400 outline-none font-mono" />
              </div>
              <div>
                <label className="text-xs text-stone-8000 font-mono mb-2 flex justify-between"><span>&gt; SYS.SYNC_FREQUENCY</span><span className="text-emerald-400">{terminalConfig.syncRate}ms</span></label>
                <input type="range" min="10" max="200" value={terminalConfig.syncRate} onChange={(e) => setTerminalConfig({ ...terminalConfig, syncRate: e.target.value })} className="w-full accent-cyan-500 h-1.5 rounded-lg cursor-pointer" />
                <div className="flex justify-between text-[10px] text-stone-500 mt-1 font-mono uppercase"><span>Extreme</span><span>Battery_Save</span></div>
              </div>
              <div onClick={() => setTerminalConfig({ ...terminalConfig, deepFocus: !terminalConfig.deepFocus })} className="flex justify-between items-center bg-stone-50 p-4 rounded-lg border border-blue-100/30 cursor-pointer hover:border-cyan-700/80 transition-colors">
                <div><span className="text-sm font-mono text-stone-600 block mb-1">强制静默模式 (DND_LOCK)</span><span className="text-xs text-stone-400">拦截非最高优先级系统通知</span></div>
                <div className={`w-12 h-6 rounded-full relative border transition-colors duration-300 ${terminalConfig.deepFocus ? 'bg-blue-100/50 border-cyan-600' : 'bg-stone-50 border-stone-200'}`}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300 ${terminalConfig.deepFocus ? 'right-1 bg-cyan-400 shadow-[0_0_10px_rgba(59,130,246,0.8)]' : 'left-1 bg-slate-500'}`} />
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-stone-200 flex gap-3 justify-end">
              <button onClick={() => setIsSettingsOpen(false)} className="px-5 py-2.5 text-stone-500 hover:text-stone-800 text-sm font-bold font-mono tracking-wider">[ 中止 ABORT ]</button>
              <button onClick={() => setIsSettingsOpen(false)} className="px-6 py-2.5 bg-blue-50/40 border border-cyan-600 hover:bg-blue-500 hover:text-[#0A0E17] text-blue-600 rounded-lg text-sm font-bold font-mono tracking-wider transition-all">[ 覆写 EXEC ]</button>
            </div>
          </div>
        </div>
      )}

      {/* 注入 SVG 动画 */}
      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: -100; }
        }
      `}</style>
    </div>
  );
}

function ProgressBar({ title, progress, color, desc }) {
  return (
    <div className="relative">
      <div className="flex justify-between text-sm font-bold mb-2"><span className="text-white tracking-wide">{title}</span><span className="text-cyan-400 font-mono">{progress}%</span></div>
      <div className="w-full bg-slate-800 rounded-full h-2 mb-3 overflow-hidden shadow-inner border border-slate-700">
        <div className={`${color} h-full transition-all duration-1000 relative`} style={{ width: `${progress}%`, boxShadow: '0 0 10px currentColor' }}>
          <div className="absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-r from-transparent to-white/50 blur-[2px]" />
        </div>
      </div>
      <p className="text-xs text-slate-400 font-medium">{desc}</p>
    </div>
  );
}

// ── 模块四：技能脑图（完整可交互版）────────────────────────────
const ICON_MAP = { Code, PenTool, Database, Briefcase, Flame, Network, Target, Lightbulb, Star, Zap, Cpu };
const COLOR_MAP = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200', ring: '#3b82f6', glow: 'shadow-blue-200' },
  rose: { bg: 'bg-rose-100', text: 'text-rose-700', border: 'border-rose-200', ring: '#f43f5e', glow: 'shadow-rose-200' },
  emerald: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200', ring: '#10b981', glow: 'shadow-emerald-200' },
  amber: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200', ring: '#f59e0b', glow: 'shadow-amber-200' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200', ring: '#a855f7', glow: 'shadow-purple-200' },
  cyan: { bg: 'bg-cyan-100', text: 'text-cyan-700', border: 'border-cyan-200', ring: '#06b6d4', glow: 'shadow-cyan-200' },
  stone: { bg: 'bg-stone-100', text: 'text-stone-700', border: 'border-stone-200', ring: '#78716c', glow: 'shadow-stone-200' },
};

// 纯 CSS 绘制的可爱 3D 人物模型
const CodeCSSAvatar = () => (
  <div className="relative w-[120px] h-[220px] flex flex-col items-center z-10 transition-transform duration-700 ease-out drop-shadow-2xl translate-y-[-10px]">
    {/* 头部组件 */}
    <div className="relative w-[76px] h-[70px] bg-[#fed7aa] rounded-[38px] shadow-[inset_-8px_-8px_16px_rgba(234,88,12,0.2),inset_4px_4px_10px_rgba(255,255,255,0.8)] z-30 flex flex-col items-center">
      {/* 头发 */}
      <div className="absolute -top-1 left-0 w-full h-[32px] bg-[#574136] rounded-t-[38px] rounded-br-[20px] shadow-[inset_-4px_-4px_8px_rgba(0,0,0,0.3)]">
         <div className="absolute -left-1 top-4 w-6 h-8 bg-[#574136] rounded-full" />
         <div className="absolute -right-1 top-3 w-8 h-8 bg-[#574136] rounded-full" />
      </div>
      {/* 眼睛 */}
      <div className="absolute top-[36px] left-[16px] w-[14px] h-[18px] bg-white rounded-full flex items-center justify-center shadow-sm">
         <div className="w-[8px] h-[12px] bg-stone-800 rounded-full flex items-start justify-end p-[1px]">
           <div className="w-[3px] h-[3px] bg-white rounded-full" />
         </div>
      </div>
      <div className="absolute top-[36px] right-[16px] w-[14px] h-[18px] bg-white rounded-full flex items-center justify-center shadow-sm">
         <div className="w-[8px] h-[12px] bg-stone-800 rounded-full flex items-start justify-end p-[1px]">
           <div className="w-[3px] h-[3px] bg-white rounded-full" />
         </div>
      </div>
      {/* 腮红 */}
      <div className="absolute top-[48px] left-[6px] w-4 h-2.5 bg-rose-400/40 rounded-full blur-[1px]" />
      <div className="absolute top-[48px] right-[6px] w-4 h-2.5 bg-rose-400/40 rounded-full blur-[1px]" />
      {/* 嘴唇/微笑 */}
      <div className="absolute top-[54px] w-3 h-1.5 border-b-[2.5px] border-amber-700/50 rounded-b-full" />
    </div>

    {/* 身体 */}
    <div className="relative w-[80px] h-[75px] -mt-[4px] z-20">
      {/* 脖颈处T恤领口 */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-3 bg-[#fed7aa] rounded-b-full shadow-[inset_0_4px_6px_rgba(0,0,0,0.1)] z-10" />
      {/* 躯干 (浅蓝色T恤) */}
      <div className="absolute inset-0 bg-[#A6C4FF] rounded-[24px] shadow-[inset_-8px_-8px_16px_rgba(59,130,246,0.3),inset_5px_5px_15px_rgba(255,255,255,0.7)]" />
    </div>

    {/* 右手臂 (举起交互) */}
    <div className="absolute top-[80px] -left-[14px] origin-top-right -rotate-[35deg] z-30 pointer-events-none">
      <div className="w-[32px] h-[28px] bg-[#9EE1A8] rounded-[16px] shadow-[inset_-2px_-4px_8px_rgba(34,197,94,0.3)] z-20 relative" />
      <div className="w-[20px] h-[35px] bg-[#fed7aa] rounded-[10px] shadow-[inset_-3px_-3px_8px_rgba(234,88,12,0.2)] mx-auto -mt-2 relative z-10" />
      {/* 发光手心 */}
      <div className="w-[26px] h-[26px] bg-[#fed7aa] rounded-full shadow-[inset_-2px_-3px_8px_rgba(234,88,12,0.2),0_0_20px_#22d3ee] mx-auto -mt-2 flex items-center justify-center">
         <div className="w-1.5 h-1.5 bg-cyan-100 rounded-full animate-ping" />
      </div>
    </div>

    {/* 左手臂 (放下) */}
    <div className="absolute top-[75px] -right-[12px] origin-top-left rotate-[15deg] z-10">
      <div className="w-[34px] h-[28px] bg-[#9EE1A8] rounded-t-[16px] rounded-b-[10px] shadow-[inset_-4px_-2px_8px_rgba(34,197,94,0.3)] relative z-20" />
      <div className="w-[20px] h-[35px] bg-[#fed7aa] rounded-[10px] shadow-[inset_-3px_-3px_8px_rgba(234,88,12,0.2)] mx-auto -mt-2 relative z-10" />
      <div className="w-[24px] h-[24px] bg-[#fed7aa] rounded-full shadow-[inset_-2px_-3px_8px_rgba(234,88,12,0.2)] mx-auto -mt-2" />
    </div>

    {/* 双腿 (紫色裤子) */}
    <div className="relative w-[60px] h-[45px] -mt-[10px] z-10 flex justify-between px-1">
      <div className="w-[26px] h-full bg-[#C5A3FF] rounded-[13px] shadow-[inset_-4px_-4px_8px_rgba(168,85,247,0.3)]" />
      <div className="w-[26px] h-full bg-[#C5A3FF] rounded-[13px] shadow-[inset_-4px_-4px_8px_rgba(168,85,247,0.3)]" />
    </div>

    {/* 双脚 (薄荷绿鞋子) */}
    <div className="relative w-[76px] h-[18px] -mt-[5px] z-20 flex justify-between">
      <div className="w-[34px] h-full bg-[#A2EBB1] rounded-t-[9px] rounded-b-[5px] border-b-[3px] border-stone-50 shadow-[inset_-3px_-2px_6px_rgba(34,197,94,0.3)]" />
      <div className="w-[34px] h-full bg-[#A2EBB1] rounded-t-[9px] rounded-b-[5px] border-b-[3px] border-stone-50 shadow-[inset_-3px_-2px_6px_rgba(34,197,94,0.3)]" />
    </div>
  </div>
);

function Module4_Skills({ skills, setSkills }) {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editForm, setEditForm] = useState(null);
  const [dragging, setDragging] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const [containerSize, setContainerSize] = useState({ w: 800, h: 500 });

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        const r = containerRef.current.getBoundingClientRect();
        setContainerSize({ w: r.width, h: r.height });
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const handleMouseDown = (e, id) => {
    e.stopPropagation();
    const node = containerRef.current.querySelector(`[data-node-id="${id}"]`);
    if (!node) return;
    const nr = node.getBoundingClientRect();
    const cr = containerRef.current.getBoundingClientRect();
    setDragOffset({ x: e.clientX - nr.left - nr.width / 2, y: e.clientY - nr.top - nr.height / 2 });
    setDragging(id);
  };

  const handleMouseMove = useCallback((e) => {
    if (!dragging || !containerRef.current) return;
    const cr = containerRef.current.getBoundingClientRect();
    const newX = ((e.clientX - cr.left - dragOffset.x) / cr.width) * 100;
    const newY = ((e.clientY - cr.top - dragOffset.y) / cr.height) * 100;
    setSkills(prev => prev.map(s => s.id === dragging ? { ...s, x: Math.max(5, Math.min(90, newX)), y: Math.max(5, Math.min(90, newY)) } : s));
  }, [dragging, dragOffset, setSkills]);

  const handleMouseUp = useCallback(() => setDragging(null), []);

  useEffect(() => {
    if (dragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragging, handleMouseMove, handleMouseUp]);

  const openAdd = () => {
    setEditForm({ label: '', icon: 'Code', color: 'blue', level: 50, desc: '', x: 50, y: 50 });
    setIsModalOpen(true);
  };

  const openEdit = (skill) => {
    setEditForm({ ...skill });
    setSelectedSkill(null);
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!editForm.label) return;
    if (editForm.id) {
      setSkills(prev => prev.map(s => s.id === editForm.id ? editForm : s));
    } else {
      setSkills(prev => [...prev, { ...editForm, id: Date.now() }]);
    }
    setIsModalOpen(false);
    setEditForm(null);
  };

  const handleDelete = (id) => {
    setSkills(prev => prev.filter(s => s.id !== id));
    setSelectedSkill(null);
  };

  const cx = (50 / 100) * containerSize.w;
  const cy = (50 / 100) * containerSize.h;

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-serif font-bold text-stone-800 mb-2">能力图谱与武器库</h1>
          <p className="text-stone-500">可视化你的核心能力，发现长板与待修补的漏洞。<span className="text-xs text-stone-400 ml-2">拖拽节点调整位置</span></p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-bold text-sm shadow-lg transition-all hover:-translate-y-0.5">
          <Plus className="w-4 h-4" /> 添加技能
        </button>
      </div>

      <div
        ref={containerRef}
        className="flex-1 bg-[#fefdfc] border-2 border-dashed border-stone-200 rounded-3xl relative overflow-hidden select-none"
        style={{ minHeight: '420px', cursor: dragging ? 'grabbing' : 'default' }}
        onClick={() => setSelectedSkill(null)}
      >
        {/* 等距视角网格背景 */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.1]" style={{
          backgroundImage: `linear-gradient(30deg, #000 1px, transparent 1px), linear-gradient(150deg, #000 1px, transparent 1px)`,
          backgroundSize: '120px 69.28px'
        }} />

        {/* 中心节点：角色立体台座 */}
        <style>{`
          @keyframes charFloat { 0%, 100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
          .anim-char-float { animation: charFloat 4s ease-in-out infinite; }
        `}</style>
        <div className="absolute z-10 pointer-events-none anim-char-float" style={{ left: '50%', top: '50%' }}>
          <div className="relative pointer-events-auto group">
            
            {/* 3D等距底座 (Pedestal) */}
            <div className="absolute left-1/2 top-1/2 -ml-16 -mt-10 w-32 h-32 drop-shadow-2xl" style={{ transform: 'rotateX(60deg) rotateZ(45deg)', transformStyle: 'preserve-3d' }}>
               {/* 底座底层厚度 */}
               <div className="absolute inset-0 bg-stone-300 rounded-[2rem]" style={{ transform: 'translateZ(-20px)' }} />
               {/* 底座中层（发光部分厚度） */}
               <div className="absolute inset-0 bg-white rounded-[2rem]" style={{ transform: 'translateZ(-10px)' }} />
               {/* 底座顶面 */}
               <div className="absolute inset-0 bg-stone-50 rounded-[2rem] border-4 border-white shadow-inner flex items-center justify-center">
                 <div className="w-20 h-20 border-2 border-stone-200 rounded-xl" />
               </div>
            </div>

            {/* 纯 CSS 构建的动态人物组件 */}
            <div className="absolute left-1/2 top-1/2 -ml-[60px] -mt-[200px]">
              <CodeCSSAvatar />
            </div>
            
            <div className="absolute left-1/2 top-1/2 -ml-[64px] mt-[10px] w-[128px] text-center px-4 py-1.5 bg-stone-900/90 backdrop-blur-md rounded-full border border-stone-700 shadow-xl font-mono text-[10px] tracking-widest text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              SYS.CORE // ACTIVE
            </div>
          </div>
        </div>

        {/* SVG 连线 */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
          {skills.map(skill => {
            const nx = (skill.x / 100) * containerSize.w;
            const ny = (skill.y / 100) * containerSize.h;
            const c = COLOR_MAP[skill.color] || COLOR_MAP.stone;
            const isDashed = skill.level < 60;
            return (
              <line
                key={`line-${skill.id}`}
                x1={cx} y1={cy} x2={nx} y2={ny}
                stroke={c.ring}
                strokeWidth={selectedSkill?.id === skill.id ? "2.5" : "1.5"}
                strokeOpacity={selectedSkill?.id === skill.id ? "0.8" : "0.3"}
                strokeDasharray={isDashed ? "6,4" : "none"}
              />
            );
          })}
        </svg>

        {/* 2.5D 技能节点 */}
        {skills.map(skill => {
          const c = COLOR_MAP[skill.color] || COLOR_MAP.stone;
          const Icon = ICON_MAP[skill.icon] || Code;
          const isSelected = selectedSkill?.id === skill.id;
          return (
            <div
              key={skill.id}
              data-node-id={skill.id}
              className={`absolute z-20 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform duration-150 ${dragging === skill.id ? 'scale-110' : 'hover:scale-110'}`}
              style={{ left: `${skill.x}%`, top: `${skill.y}%`, cursor: dragging === skill.id ? 'grabbing' : 'grab' }}
              onMouseDown={(e) => handleMouseDown(e, skill.id)}
              onClick={(e) => { e.stopPropagation(); setSelectedSkill(isSelected ? null : skill); }}
            >
              <div className="relative w-20 h-20 mb-8">
                 {/* 3D Platform Render */}
                 <div className="absolute inset-0 w-20 h-20" style={{ transform: 'rotateX(60deg) rotateZ(45deg)', transformStyle: 'preserve-3d' }}>
                    {/* 平台下层（厚度阴影层） */}
                    <div className={`absolute inset-0 rounded-[1.25rem] shadow-2xl transition-all ${c.bg}`} style={{ filter: 'brightness(0.85)', transform: `translateZ(${isSelected ? '-5px' : '-16px'})` }} />
                    {/* 平台顶面 */}
                    <div className={`absolute inset-0 rounded-[1.25rem] flex items-center justify-center transition-all ${c.bg} border-[3px] border-white`} style={{ transform: `translateZ(${isSelected ? '15px' : '0px'})` }} />
                 </div>
                 
                 {/* 站立在该平台上的 3D 浮空 Icon */}
                 <div className={`absolute inset-0 flex flex-col items-center justify-end pb-[2.5rem] drop-shadow-xl transition-transform duration-300 ${isSelected ? '-translate-y-4 scale-110' : ''}`}>
                    <Icon className={`w-9 h-9 ${c.text}`} strokeWidth={2.5} />
                 </div>
              </div>

              {/* 进度条与标签（视觉上浮在空中） */}
              <div className="absolute -bottom-2 w-24">
                <div className="w-full h-1 bg-stone-200/90 rounded-full overflow-hidden mb-1.5 shadow-sm border border-stone-200">
                  <div className="h-full rounded-full transition-all" style={{ width: `${skill.level}%`, backgroundColor: c.ring }} />
                </div>
                <div className="text-center">
                  <span className={`text-[11px] font-bold tracking-wide px-2.5 py-1 rounded shadow-md border bg-white ${c.text}`} style={{ borderColor: `${c.ring}40` }}>{skill.label}</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* 选中节点详情卡 */}
        {selectedSkill && (() => {
          const c = COLOR_MAP[selectedSkill.color] || COLOR_MAP.stone;
          const Icon = ICON_MAP[selectedSkill.icon] || Code;
          return (
            <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-xl border border-stone-100 p-5 w-64 z-30 animate-in slide-in-from-bottom-3 duration-200" onClick={e => e.stopPropagation()}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${c.bg} ${c.border}`}><Icon className={`w-5 h-5 ${c.text}`} /></div>
                <div><p className="font-bold text-stone-800">{selectedSkill.label}</p><p className="text-xs text-stone-400">{selectedSkill.desc}</p></div>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1"><span className="text-stone-500">熟练度</span><span className="font-bold" style={{ color: c.ring }}>{selectedSkill.level}%</span></div>
                <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${selectedSkill.level}%`, backgroundColor: c.ring }} /></div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(selectedSkill)} className="flex-1 py-2 bg-stone-100 hover:bg-stone-200 rounded-xl text-stone-700 text-xs font-bold transition-colors">编辑</button>
                <button onClick={() => handleDelete(selectedSkill.id)} className="py-2 px-3 bg-rose-50 hover:bg-rose-100 rounded-xl text-rose-500 text-xs font-bold transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          );
        })()}
      </div>

      {/* 技能图例 */}
      <div className="mt-4 flex gap-4 flex-wrap">
        {skills.map(skill => {
          const c = COLOR_MAP[skill.color] || COLOR_MAP.stone;
          return (
            <div key={skill.id} className="flex items-center gap-2 text-xs text-stone-500">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.ring }} />
              <span>{skill.label}</span>
              <span className="font-bold" style={{ color: c.ring }}>{skill.level}%</span>
            </div>
          );
        })}
      </div>

      {/* 编辑/新建 Modal */}
      {isModalOpen && editForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/30 backdrop-blur-sm p-4 animate-in fade-in" onClick={() => setIsModalOpen(false)}>
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 relative border border-stone-100" onClick={e => e.stopPropagation()}>
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-stone-400 hover:text-stone-700"><X className="w-5 h-5" /></button>
            <h2 className="text-2xl font-bold text-stone-800 mb-6 flex items-center gap-2"><Network className="w-6 h-6 text-purple-500" />{editForm.id ? '编辑技能节点' : '添加新技能'}</h2>

            <div className="space-y-5">
              <div>
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5 block">技能名称</label>
                <input value={editForm.label} onChange={e => setEditForm({ ...editForm, label: e.target.value })} placeholder="如：全栈开发" className="w-full border-2 border-stone-200 focus:border-purple-400 rounded-xl p-3 outline-none text-stone-800 font-bold" />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5 block">简要描述</label>
                <input value={editForm.desc} onChange={e => setEditForm({ ...editForm, desc: e.target.value })} placeholder="如：React / Node / TypeScript" className="w-full border-2 border-stone-200 focus:border-purple-400 rounded-xl p-3 outline-none text-stone-700 text-sm" />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 flex justify-between"><span>熟练度</span><span className="text-purple-500">{editForm.level}%</span></label>
                <input type="range" min="0" max="100" value={editForm.level} onChange={e => setEditForm({ ...editForm, level: Number(e.target.value) })} className="w-full accent-purple-500" />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 block">颜色</label>
                <div className="flex gap-2 flex-wrap">
                  {Object.entries(COLOR_MAP).map(([key, c]) => (
                    <button key={key} onClick={() => setEditForm({ ...editForm, color: key })} className={`w-8 h-8 rounded-full border-2 transition-all ${editForm.color === key ? 'scale-125 border-stone-800' : 'border-transparent hover:scale-110'}`} style={{ backgroundColor: c.ring }} />
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 block">图标</label>
                <div className="flex gap-2 flex-wrap">
                  {Object.entries(ICON_MAP).map(([key, Icon]) => (
                    <button key={key} onClick={() => setEditForm({ ...editForm, icon: key })} className={`w-9 h-9 rounded-xl flex items-center justify-center border-2 transition-all ${editForm.icon === key ? 'bg-purple-100 border-purple-400 text-purple-600' : 'bg-stone-50 border-stone-200 text-stone-500 hover:bg-stone-100'}`}>
                      <Icon className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-3 bg-stone-100 hover:bg-stone-200 rounded-xl font-bold text-stone-700 transition-colors">取消</button>
              <button onClick={handleSave} disabled={!editForm.label} className="flex-1 py-3 bg-stone-900 hover:bg-stone-800 rounded-xl font-bold text-white transition-colors disabled:opacity-50">保存节点</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
