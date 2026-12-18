import { signIn, signUp } from "@/app/actions";
import Cosmos from "@/app/components/Cosmos";
import Message from "@/app/components/Message";
import SubmitButton from "@/app/components/SubmitButton";

// このページはURLの ?next= や ?message= を読むので、あらかじめ作っておかない
export const instant = false;

const INPUT =
    "mt-1.5 block w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-slate-100 placeholder-slate-500 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30";

export default async function LoginPage({
    searchParams,
}: {
    searchParams: Promise<{ next?: string; message?: string }>;
}) {
    const { next, message } = await searchParams;

    return (
        <Cosmos>
            <section className="mx-auto mt-6 max-w-sm rounded-2xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-black/40 backdrop-blur-xl">
                <h1 className="text-2xl font-bold tracking-tight">おかえりなさい</h1>
                <p className="mt-1 text-sm text-slate-400">初めての人は「新規登録」、登録済みの人は「ログイン」</p>
                <form className="mt-6">
                    {/* ログインの後に移る場所（会員ページから来たときは /private） */}
                    <input type="hidden" name="next" value={next ?? "/"} />
                    <label className="text-sm font-medium text-slate-300">メールアドレス</label>
                    <input type="email" name="email" required autoComplete="email" className={INPUT} placeholder="you@example.com" />
                    <label className="mt-4 block text-sm font-medium text-slate-300">パスワード</label>
                    <input
                        type="password"
                        name="password"
                        required
                        minLength={6}
                        autoComplete="current-password"
                        className={INPUT}
                        placeholder="6文字以上"
                    />
                    <div className="mt-6 flex flex-col gap-2.5">
                        <SubmitButton
                            formAction={signIn}
                            pendingText="確認中..."
                            className="rounded-lg bg-gradient-to-r from-indigo-500 to-emerald-500 py-2.5 font-semibold text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40"
                        >
                            ログイン
                        </SubmitButton>
                        <SubmitButton
                            formAction={signUp}
                            pendingText="確認中..."
                            className="rounded-lg border border-white/15 py-2.5 font-medium text-slate-200 hover:bg-white/5"
                        >
                            新規登録
                        </SubmitButton>
                    </div>
                </form>
                <Message text={message} />
                <p className="mt-5 text-center text-xs text-slate-500">確認メールのリンクは、このブラウザで開いてください</p>
            </section>
        </Cosmos>
    );
}
