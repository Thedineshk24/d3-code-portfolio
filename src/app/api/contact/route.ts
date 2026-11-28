import { NextResponse } from "next/server";
import { portfolioOwner } from "@/data";
import { validateInquiry } from "@/lib/domain";
import type { InquiryInput } from "@/types/portfolio";

export async function POST(request: Request): Promise<NextResponse> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const candidate =
    typeof rawBody === "object" && rawBody !== null
      ? (rawBody as Partial<InquiryInput>)
      : {};

  const validation = validateInquiry({
    name: typeof candidate.name === "string" ? candidate.name : "",
    email: typeof candidate.email === "string" ? candidate.email : "",
    company: typeof candidate.company === "string" ? candidate.company : undefined,
    message: typeof candidate.message === "string" ? candidate.message : "",
  });

  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields.",
        errors: validation.errors,
      },
      { status: 400 },
    );
  }

  const fallbackEmail = portfolioOwner.email;
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json({
      ok: true,
      mode: "fallback",
      fallbackEmail,
      inquiry: validation.data,
    });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || fallbackEmail;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Inquiry <onboarding@resend.dev>";

  const subjectPrefix = validation.data.company
    ? `[Portfolio Inquiry · ${validation.data.company}]`
    : "[Portfolio Inquiry]";

  try {
    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: validation.data.email,
        subject: `${subjectPrefix} from ${validation.data.name}`,
        text: [
          `Name: ${validation.data.name}`,
          `Email: ${validation.data.email}`,
          validation.data.company
            ? `Company: ${validation.data.company}`
            : null,
          "",
          validation.data.message,
        ]
          .filter(Boolean)
          .join("\n"),
      }),
    });

    if (!providerResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your Inquiry right now. Please copy the direct address.",
          fallbackEmail,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "sent",
      fallbackEmail,
      inquiry: validation.data,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Network error while delivering your Inquiry. Please copy the direct address.",
        fallbackEmail,
      },
      { status: 502 },
    );
  }
}
