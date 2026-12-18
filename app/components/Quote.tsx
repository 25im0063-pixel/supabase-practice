"use client";
import { useEffect, useState } from "react";

const QUOTES = [
    "小さな一歩も、書き留めれば前進になる。",
    "完璧より、まず始めること。",
    "今日のメモが、明日の自分を助ける。",
    "やることを書き出せば、頭は次のことを考えられる。",
    "続けた人だけが、景色を変えられる。",
    "迷ったら、いちばん小さいタスクから。",
];

// 6秒ごとに、やる気の出る一言を入れ替える
export default function Quote() {
    const [i, setI] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => setI((n) => (n + 1) % QUOTES.length), 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <p key={i} className="fade-in text-sm italic text-slate-400">
            “{QUOTES[i]}”
        </p>
    );
}
