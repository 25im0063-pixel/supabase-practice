import Link from "next/link";
import Cosmos from "@/app/components/Cosmos";

export default function AuthErrorPage() {
    return (
        <Cosmos>
            <section className="mx-auto mt-6 max-w-sm rounded-2xl border border-rose-500/30 bg-rose-500/10 p-7 text-center backdrop-blur-xl">
                <h1 className="text-xl font-bold">ログインできませんでした</h1>
                <p className="mt-2 text-sm text-rose-200/80">
                    確認メールのリンクの期限が切れているか、新規登録をしたのとは別のブラウザでリンクを開いた可能性があります。
                </p>
                <Link href="/login" className="mt-5 inline-block text-sm font-medium text-indigo-300 hover:text-indigo-200">
                    ← ログイン画面に戻る
                </Link>
            </section>
        </Cosmos>
    );
}
