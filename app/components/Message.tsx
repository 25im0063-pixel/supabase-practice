// 成功は緑、失敗は赤で表示する
export default function Message({ text }: { text?: string }) {
    if (!text) return null;
    const isError = /できません|失敗|エラー|Invalid|not/i.test(text);
    return (
        <p
            className={`fade-in mt-4 rounded-lg border px-4 py-2.5 text-sm ${
                isError
                    ? "border-rose-500/30 bg-rose-500/10 text-rose-200"
                    : "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
            }`}
        >
            {text}
        </p>
    );
}
