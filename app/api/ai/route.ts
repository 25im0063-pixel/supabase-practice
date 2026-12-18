import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

// ボタンごとに、Geminiへのお願いの文を変える
const PROMPTS: Record<string, string> = {
    summary: '次のメモを、日本語で3行以内に要約してください。',
    todo: '次のメモから、やるべきことを日本語のToDoリスト（- で始まる箇条書き）にしてください。',
    english: '次のメモを、自然な英語に翻訳してください。',
};

export async function POST(request: Request) {
    // ① ログインしている人だけが使える（URLを知っている他人に、APIキーの枠を使われない）
    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    if (!data) {
        return NextResponse.json({ error: 'ログインしてください' }, { status: 401 });
    }

    if (!process.env.GEMINI_API_KEY) {
        return NextResponse.json(
            { error: 'GEMINI_API_KEYが設定されていません。.env.localを確認し、npm run devを再起動してください' },
            { status: 500 }
        );
    }

    const { mode } = await request.json();
    const instruction = PROMPTS[mode];
    if (!instruction) {
        return NextResponse.json({ error: '知らない操作です' }, { status: 400 });
    }

    // ② メモの中身はブラウザから受け取らず、サーバーがSupabaseから自分の最新のメモを読む
    const { data: note } = await supabase
        .from('memos')
        .select('content')
        .eq('user_id', data.claims.sub)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

    const content = note?.content?.trim();
    if (!content) {
        return NextResponse.json({ error: '先にメモを書いて「保存」を押してください' }, { status: 400 });
    }

    try {
        // ③ APIキーを使ってGeminiに問い合わせる（キーはサーバーの中だけ）
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const response = await ai.models.generateContent({
            model: 'gemini-3.1-flash-lite',
            contents: `${instruction}\n\n---\n${content}`,
        });
        return NextResponse.json({ answer: response.text });
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        return NextResponse.json(
            { error: `Gemini APIの呼び出しに失敗しました ${message.substring(0, 160)}...` },
            { status: 500 }
        );
    }
}
