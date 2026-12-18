import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { deleteMemo, saveNote, signOut } from "@/app/actions";
import AiPanel from "./AiPanel";
import DeleteButton from "./DeleteButton";
import NoteEditor from "./NoteEditor";
import Cosmos from "@/app/components/Cosmos";
import Icon from "@/app/components/Icon";
import Message from "@/app/components/Message";
import Quote from "@/app/components/Quote";
import SubmitButton from "@/app/components/SubmitButton";

// このページは開くたびにログイン状態を確かめるので、あらかじめ作っておかない
export const instant = false;

// 日本時間の「今」に合わせたあいさつ
function greeting() {
    const hour = Number(new Date().toLocaleString("en-US", { timeZone: "Asia/Tokyo", hour: "numeric", hour12: false }));
    if (hour < 11) return "おはようございます";
    if (hour < 18) return "こんにちは";
    return "こんばんは";
}

export default async function PrivatePage({
    searchParams,
}: {
    searchParams: Promise<{ message?: string }>;
}) {
    // ここから先は、ページを開いた人ごとに、そのときに処理する
    await connection();

    const supabase = await createClient();
    // サーバー側でログイン状態を確かめる
    const { data } = await supabase.auth.getClaims();

    // ログインしていなければ、ページを渡さずにログイン画面へ移す
    if (!data) {
        redirect("/login?next=/private");
    }

    // 自分のメモの履歴を、新しい順に読み込む
    const { data: memos } = await supabase
        .from("memos")
        .select("id, content, created_at")
        .eq("user_id", data.claims.sub)
        .order("created_at", { ascending: false })
        .limit(50);

    const { message } = await searchParams;

    // 日時を、日本時間で読みやすくする
    const format = (iso: string) =>
        new Date(iso).toLocaleString("ja-JP", {
            timeZone: "Asia/Tokyo",
            month: "numeric",
            day: "numeric",
            weekday: "short",
            hour: "2-digit",
            minute: "2-digit",
        });

    return (
        <Cosmos>
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{greeting()}</h1>
                    <p className="mt-1 text-sm text-slate-400">{data.claims.email}</p>
                    <div className="mt-3">
                        <Quote />
                    </div>
                </div>
                <form action={signOut}>
                    <SubmitButton
                        pendingText="..."
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-sm text-slate-300 hover:bg-white/5"
                    >
                        <Icon name="logout" className="h-4 w-4" /> ログアウト
                    </SubmitButton>
                </form>
            </div>

            <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
                <h2 className="mb-4 font-semibold">新しいメモ</h2>
                {/* 保存するたびに key が変わるので、入力欄がまっさらに戻る */}
                <NoteEditor key={`${data.claims.sub}-${memos?.[0]?.id ?? 0}`} action={saveNote} />
                <Message text={message} />
            </section>

            <AiPanel />

            <section className="mt-6">
                <div className="mb-3 flex items-baseline justify-between">
                    <h2 className="font-semibold">履歴</h2>
                    <span className="text-xs text-slate-500">{memos?.length ?? 0} 件</span>
                </div>
                {memos && memos.length > 0 ? (
                    <ul className="space-y-3">
                        {memos.map((m, i) => (
                            <li
                                key={m.id}
                                className="fade-in rounded-xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl transition hover:border-white/20"
                                style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-slate-500">
                                        {format(m.created_at)}
                                        {i === 0 && (
                                            <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                                                最新
                                            </span>
                                        )}
                                    </span>
                                    <form action={deleteMemo}>
                                        <input type="hidden" name="id" value={m.id} />
                                        <DeleteButton />
                                    </form>
                                </div>
                                <p className="mt-2 whitespace-pre-wrap leading-relaxed text-slate-200">{m.content}</p>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="rounded-xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-500">
                        まだメモがありません。最初の一歩を書いてみよう。
                    </p>
                )}
            </section>

            <Link href="/" className="mt-8 inline-block text-sm text-slate-400 transition hover:text-white">
                ← トップに戻る
            </Link>
        </Cosmos>
    );
}
