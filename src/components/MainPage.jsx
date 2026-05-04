

const previewTasks = [
  "Design landing page",
  "Review project tasks",
  "Ship today's update",
];
import { Link } from "react-router-dom";
import Task from "./Task";
const MainPage = () => {
  return (
    <section className="main-hero relative min-h-screen overflow-hidden bg-[#050509] px-5 pb-16 pt-6 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(130,147,255,0.38),transparent_32%),radial-gradient(circle_at_48%_42%,rgba(138,43,226,0.24),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_34%)]" />
      <div className="stars-layer pointer-events-none absolute inset-0" />

      

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-96px)] max-w-6xl flex-col items-center justify-center text-center">
        <div className="hero-copy mx-auto max-w-4xl">
          <p className="mx-auto mb-6 inline-flex rounded-full border border-[#8995ff]/45 bg-white/[0.035] px-5 py-2 text-sm font-medium text-slate-200 shadow-[0_0_34px_rgba(137,149,255,0.18)]">
            Unlock Your Focused Workspace
          </p>

          <h1 className="text-4xl font-semibold leading-[0.95] tracking-normal text-slate-100 sm:text-7xl lg:text-7xl ">
            Organize Your Tasks <br />Like An Expert
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Create, track, and complete your daily priorities from one calm todo
            workspace.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
             <Link to={'/task'}><button className="hero-button hero-button-primary cursor-pointer" >
              Open tasks
            </button></Link> 
            <a
              href="#hero-preview"
              className="hero-button hero-button-secondary"
            >
              Find out more
            </a>
          </div>
        </div>

        <div
          id="hero-preview"
          className="hero-preview relative mt-14 grid w-full max-w-5xl grid-cols-1 gap-5 px-1 sm:grid-cols-3"
        >
          <div className="dashboard-card hidden rotate-[-11deg] sm:block">
            <p className="mb-5 text-sm text-slate-300">Quick capture</p>
            <div className="rounded-full border border-[#8791ff]/30 bg-white/[0.06] px-4 py-2 text-sm text-slate-200">
              Notes + reminders + ideas
            </div>
            <button className="mt-5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#161522]">
              +
            </button>
          </div>

          <div className="dashboard-card dashboard-card-main">
            <h2 className="text-xl font-semibold text-white">Today&apos;s Focus</h2>
            <div className="mt-4 inline-flex rounded-full bg-black/35 p-1 text-sm">
              <span className="rounded-full bg-[#6674F6] px-4 py-2 text-white">
                Tasks (3)
              </span>
              <span className="px-4 py-2 text-slate-300">Done (0)</span>
            </div>
            <div className="mt-7 space-y-3">
              {previewTasks.map((task, index) => (
                <div
                  key={task}
                  className="flex items-center gap-3 rounded-xl border border-[#6674F6]/30 bg-black/25 p-3 text-left"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#6674F6]/50 text-xs text-[#9DA7FF]">
                    {index + 1}
                  </span>
                  <span className="text-sm text-slate-300">{task}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-card hidden rotate-[10deg] sm:block">
            <p className="mb-5 text-sm text-slate-300">Workspace board</p>
            <div className="space-y-3">
              <span className="block h-3 rounded-full bg-[#6674F6]/70" />
              <span className="block h-3 w-4/5 rounded-full bg-white/20" />
              <span className="block h-3 w-3/5 rounded-full bg-white/15" />
              <span className="block h-3 w-5/6 rounded-full bg-[#6674F6]/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainPage;
