import Link from "next/link";
import { connection } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { signOut } from "@/app/actions";
import Cosmos from "@/app/components/Cosmos";
import Icon from "@/app/components/Icon";
import Quote from "@/app/components/Quote";
import SubmitButton from "@/app/components/SubmitButton";

// このページは開くたびにログイン状態を確かめるので、あらかじめ作っておかない
export const instant = false;

const FEATURES = [
  { icon: "lock", title: "あなただけのメモ", text: "RLSで守られ、他の人には見えません。" },
  { icon: "phone", title: "どこからでも", text: "PCでもスマホでも、同じメモに続きを書けます。" },
  { icon: "sparkles", title: "AIで整理", text: "要約・ToDo・英訳をワンクリックで。" },
] as const;

export default async function Home() {
  // ここから先は、ページを開いた人ごとに、そのときに処理する
  await connection();

  const supabase = await createClient();
  // ログインしているかどうかを確かめる（ログインしていなければ data は null）
  const { data } = await supabase.auth.getClaims();

  return (
    <Cosmos>
      <section className="pt-8 text-center sm:pt-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Supabase × Gemini
        </span>

        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          書き出せば、
          <br />
          <span className="shimmer">前に進める。</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-slate-400">
          今日の考えやタスクをメモして、AIが要約とToDoに整理。毎日の一歩を、少しずつ確かなものに。
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {data ? (
            <>
              <Link
                href="/private"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-indigo-500/40"
              >
                メモを開く <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <form action={signOut}>
                <SubmitButton
                  pendingText="ログアウト中..."
                  className="rounded-xl border border-white/15 px-6 py-3 text-slate-300 hover:bg-white/5"
                >
                  ログアウト
                </SubmitButton>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-indigo-500/40"
              >
                無料で始める <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="/login" className="rounded-xl border border-white/15 px-6 py-3 text-slate-300 transition hover:bg-white/5">
                ログイン
              </Link>
            </>
          )}
        </div>
        {data && <p className="mt-3 text-xs text-slate-500">ログイン中：{data.claims.email}</p>}

        <div className="mt-10 flex justify-center">
          <Quote />
        </div>
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-indigo-400/40"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
              <Icon name={f.icon} />
            </div>
            <p className="mt-4 font-semibold">{f.title}</p>
            <p className="mt-1 text-sm text-slate-400">{f.text}</p>
          </div>
        ))}
      </section>
    </Cosmos>
  );
}
