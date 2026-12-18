import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { saveNote, signOut } from "@/app/actions";
import AiPanel from "./AiPanel";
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

    // 自分のメモを読み込む（まだ保存していなければ null）
    const { data: note } = await supabase
        .from("notes")
        .select("content, updated_at")
        .eq("user_id", data.claims.sub)
        .maybeSingle();

    const { message } = await searchParams;

    // 保存した日時を、日本時間で読みやすくする
    const savedAt = note?.updated_at
        ? new Date(note.updated_at).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })
        : null;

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
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-semibold">マイメモ</h2>
                    {savedAt && <p className="text-xs text-slate-500">最終保存 {savedAt}</p>}
                </div>
                <NoteEditor key={data.claims.sub} initial={note?.content ?? ""} action={saveNote} />
                <Message text={message} />
            </section>

            <AiPanel />

            <Link href="/" className="mt-8 inline-block text-sm text-slate-400 transition hover:text-white">
                ← トップに戻る
            </Link>
        </Cosmos>
    );
}
