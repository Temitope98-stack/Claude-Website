import { NextResponse } from "next/server";

// Stub endpoint — validates and accepts the inquiry, but does not yet send
// email anywhere. Wire this up to a real provider (e.g. Resend, SendGrid,
// or a form service like Formspree/Web3Forms) once credentials are available,
// then forward `data` there instead of just returning ok.
export async function POST(request: Request) {
  const data = await request.json().catch(() => null);

  if (!data || !data.name || !data.email || !data.message) {
    return NextResponse.json({ ok: false, error: "Missing required fields." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
