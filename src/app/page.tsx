import WorkspaceLayout from "./(workspace)/layout";

export default function Home() {
  return (
    <WorkspaceLayout>
      <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#050816] via-black to-[#020617]">
        <div className="rounded-2xl border border-white/5 bg-white/5 px-8 py-6 text-center shadow-2xl shadow-purple-500/30 backdrop-blur">
          <h1 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-2xl font-semibold text-transparent">
            Weavy Workflow Builder Clone
          </h1>
          <p className="mt-2 text-xs text-slate-300">
            Canvas, nodes, execution engine, and history panel will render here.
          </p>
        </div>
      </div>
    </WorkspaceLayout>
  );
}
