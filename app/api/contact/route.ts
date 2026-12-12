import { NextResponse } from "next/server";

const NAME_REGEX = /^[\p{L}\s'-]{2,50}$/u;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_REGEX = /^(?=.{10,1000}$)(?!.*<[^>]+>)[\s\S]*$/;

interface ContactPayload {
    name?: unknown;
    email?: unknown;
    message?: unknown;
}

export async function POST(request: Request) {
    try {
        const body = (await request.json()) as ContactPayload;
        const name = typeof body.name === "string" ? body.name.trim() : "";
        const email = typeof body.email === "string" ? body.email.trim() : "";
        const message = typeof body.message === "string" ? body.message.trim() : "";

        if (!NAME_REGEX.test(name) || !EMAIL_REGEX.test(email) || !MESSAGE_REGEX.test(message)) {
            return NextResponse.json(
                { ok: false, error: "validation_failed" },
                { status: 400 }
            );
        }

        const botToken = process.env.TELEGRAM_BOT_TOKEN;
        const chatId = process.env.TELEGRAM_CHAT_ID;

        if (botToken && chatId) {
            const text = [
                "New portfolio contact message:",
                `Name: ${name}`,
                `Email: ${email}`,
                `Message:\n${message}`,
            ].join("\n\n");

            const tgResponse = await fetch(
                `https://api.telegram.org/bot${botToken}/sendMessage`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        chat_id: chatId,
                        text,
                    }),
                }
            );

            if (tgResponse.ok) {
                return NextResponse.json({ ok: true, delivered: true });
            }
        }

        return NextResponse.json({ ok: true, delivered: false });
    } catch {
        return NextResponse.json(
            { ok: false, error: "invalid_request" },
            { status: 400 }
        );
    }
}
