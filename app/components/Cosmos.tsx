import Link from "next/link";

// どのページでも使う「動く背景」と「上のバー」
export default function Cosmos({ children }: { children: React.ReactNode }) {
    return (
        <main className="relative min-h-screen overflow-hidden bg-[#0b1020] text-slate-100">
            <div aria-hidden className="pointer-events-none fixed inset-0">
                <div className="blob blob-1" />
                <div className="blob blob-2" />
                <div className="blob blob-3" />
                <div className="grid-bg absolute inset-0" />
            </div>

            <header className="relative z-10 border-b border-white/10 bg-[#0b1020]/60 backdrop-blur-xl">
                <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 text-sm font-bold text-white shadow-lg shadow-indigo-500/30">
                            N
                        </span>
                        <span className="font-semibold tracking-tight">Noteflow</span>
                    </Link>
                    <Link href="/private" className="text-sm text-slate-400 transition hover:text-white">
                        会員ページ
                    </Link>
                </div>
            </header>

            <div className="fade-in relative z-10 mx-auto max-w-3xl px-5 py-10">{children}</div>
        </main>
    );
}
