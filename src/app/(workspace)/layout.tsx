import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#050816] via-black to-[#050816] text-slate-100">
      <header className="flex items-center justify-between border-b border-white/5 px-6 py-3 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-gradient-to-tr from-purple-500 via-pink-500 to-cyan-400 shadow-[0_0_25px_rgba(168,85,247,0.7)]" />
          <span className="text-sm font-semibold tracking-tight text-slate-50">
            Weavy Workflow Builder
          </span>
        </div>
        <nav className="flex items-center gap-4">
          <Link
            href="/"
            className="text-xs font-medium text-slate-300 hover:text-white"
          >
            Canvas
          </Link>
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-7 w-7",
                },
              }}
            />
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-100 shadow-sm ring-1 ring-white/10 transition hover:bg-white/10">
                Sign in
              </button>
            </SignInButton>
          </SignedOut>
        </nav>
      </header>
      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  );
}


