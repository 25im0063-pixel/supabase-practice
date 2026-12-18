"use client";
import { useState } from "react";
import Icon from "@/app/components/Icon";

const BUTTONS = [
    { mode: "summary", label: "要約する" },
    { mode: "todo", label: "ToDoにする" },
    { mode: "english", label: "英語に翻訳" },
];

export default function AiPanel() {
    const [answer, setAnswer] = useState("");
    const [isError, setIsError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [active, setActive] = useState("");
    const [copied, setCopied] = useState(false);

    async function askAi(mode: string) {
        setLoading(true);
        setActive(mode);
        setAnswer("");
        setIsError(false);
        try {
            const res = await fetch("/api/ai", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ mode }),
            });
            const data = await res.json();
            setAnswer(data.answer ?? data.error ?? "エラーが発生しました");
            setIsError(!data.answer);
        } catch {
            setAnswer("サーバーとの通信に失敗しました");
            setIsError(true);
        } finally {
            setLoading(false);
        }
    }

    async function copy() {
        try {
            await navigator.clipboard.writeText(answer);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            setCopied(false);
        }
    }

    return (
        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-300">
                    <Icon name="sparkles" className="h-4 w-4" />
                </span>
                <div>
                    <h2 className="font-semibold">AIアシスタント</h2>
                    <p className="text-xs text-slate-500">保存したメモをGeminiが読みます</p>
                </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
                {BUTTONS.map((b) => (
                    <button
                        key={b.mode}
                        onClick={() => askAi(b.mode)}
                        disabled={loading}
                        className={`cursor-pointer rounded-lg border px-3 py-2.5 text-sm font-medium transition active:scale-95 disabled:cursor-wait disabled:opacity-40 ${
                            active === b.mode
                                ? "border-indigo-400/60 bg-indigo-500/15 text-indigo-200"
                                : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                        }`}
                    >
                        {b.label}
                    </button>
                ))}
            </div>

            {loading && (
                <div className="fade-in mt-5 space-y-2">
                    <div className="h-3 w-3/4 animate-pulse rounded bg-white/10" />
                    <div className="h-3 w-full animate-pulse rounded bg-white/10" />
                    <div className="h-3 w-2/3 animate-pulse rounded bg-white/10" />
                    <p className="pt-1 text-xs text-slate-500">Geminiが考えています...</p>
                </div>
            )}

            {!loading && answer && (
                <div
                    className={`fade-in mt-5 rounded-xl border p-4 ${
                        isError ? "border-rose-500/30 bg-rose-500/10 text-rose-200" : "border-white/10 bg-black/20"
                    }`}
                >
                    <p className="whitespace-pre-wrap leading-relaxed">{answer}</p>
                    {!isError && (
                        <button onClick={copy} className="mt-3 cursor-pointer text-xs font-medium text-indigo-300 hover:text-indigo-200">
                            {copied ? "✓ コピーしました" : "コピー"}
                        </button>
                    )}
                </div>
            )}
        </section>
    );
}
