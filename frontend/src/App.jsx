import { useScrollProgress } from './lib/useScrollProgress';
import { HeroCanvas } from './components/HeroCanvas';

export default function App() {
  const progress = useScrollProgress();
  const bgOpacity = 0.9 - progress * 0.1;

  return (
    <div className="relative min-h-screen bg-black overflow-x-hidden">
      {/* 动态背景 */}
      <div
        className="fixed inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 100%, #1366ec, transparent),
            linear-gradient(180deg, #7366ff 0%, #1154c0 100%)
          `,
          opacity: bgOpacity,
        }}
      />

      {/* 3D 星球画布 */}
      <HeroCanvas progress={progress} />

      {/* 顶部进度条 */}
      <div
        className="fixed top-0 left-0 h-1 bg-white z-50 transition-all duration-100 ease-linear"
        style={{ width: `${progress * 100}%` }}
      />

      {/* 内容区（触发滚动） */}
      <div className="relative z-10 pt-40 pb-40 px-6 text-white min-h-[200vh]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to the <span className="text-cyan-300">Cosmic Portal</span>
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-10">
            Scroll to journey through the galaxy. The universe awaits.
          </p>
          <div className="mt-20 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <p>You've scrolled: <strong>{Math.round(progress * 100)}%</strong></p>
            <p className="mt-2 text-sm opacity-75">
              Camera Y: {Math.round(Math.sin((progress - 0.5) * Math.PI) * 250)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}