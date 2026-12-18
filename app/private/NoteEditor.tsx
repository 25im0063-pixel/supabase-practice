"use client";
import { useState } from "react";
import SubmitButton from "@/app/components/SubmitButton";

// メモの入力欄（文字数カウンター付き）
export default function NoteEditor({
    initial,
    action,
}: {
    initial: string;
    action: (formData: FormData) => void | Promise<void>;
}) {
    const [text, setText] = useState(initial);
    const changed = text !== initial;

    return (
        <form action={action}>
            <textarea
                name="content"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="今日やりたいこと、考えていること、何でも書いてみよう。"
                className="block h-52 w-full resize-y rounded-xl border border-white/10 bg-black/20 p-4 leading-relaxed text-slate-100 placeholder-slate-500 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
            />
            <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                    {text.length} 文字
                    {changed && <span className="ml-3 text-amber-300">● 未保存の変更があります</span>}
                </span>
                <SubmitButton
                    pendingText="保存中..."
                    className="rounded-lg bg-gradient-to-r from-indigo-500 to-emerald-500 px-6 py-2 font-semibold text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40"
                >
                    保存
                </SubmitButton>
            </div>
        </form>
    );
}
