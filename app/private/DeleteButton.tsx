"use client";
import { useFormStatus } from "react-dom";

// 消す前に確認するボタン
export default function DeleteButton() {
    const { pending } = useFormStatus();
    return (
        <button
            disabled={pending}
            onClick={(e) => {
                if (!confirm("このメモを削除しますか？")) e.preventDefault();
            }}
            className="cursor-pointer rounded-md px-2 py-1 text-xs text-slate-500 transition hover:bg-rose-500/10 hover:text-rose-300 disabled:opacity-40"
        >
            {pending ? "削除中..." : "削除"}
        </button>
    );
}
