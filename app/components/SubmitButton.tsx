"use client";
import { useFormStatus } from "react-dom";

// 送信中は押せなくして、文字を変えるボタン（二重送信を防ぐ）
export default function SubmitButton({
    children,
    pendingText,
    className,
    formAction,
}: {
    children: React.ReactNode;
    pendingText: string;
    className: string;
    formAction?: (formData: FormData) => void | Promise<void>;
}) {
    const { pending } = useFormStatus();
    return (
        <button
            formAction={formAction}
            disabled={pending}
            className={`${className} cursor-pointer transition active:scale-95 disabled:cursor-wait disabled:opacity-50`}
        >
            {pending ? pendingText : children}
        </button>
    );
}
