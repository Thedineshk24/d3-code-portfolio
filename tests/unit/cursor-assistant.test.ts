import { describe, expect, it } from "vitest";
import { answerVisitorQuestion, SUGGESTED_PROMPTS } from "@/lib/cursor-assistant";

describe("cursor-assistant grounded replies", () => {
  it("answers every suggested prompt with verified citations and tool traces", () => {
    for (const prompt of SUGGESTED_PROMPTS) {
      const reply = answerVisitorQuestion(prompt);
      expect(reply.answer.length).toBeGreaterThan(20);
      expect(reply.toolTrace.length).toBeGreaterThan(0);
      expect(reply.citations.length).toBeGreaterThan(0);
    }
  });

  it("explains the Radix UI stall rationale, Base UI migration, and CWV wins", () => {
    const reply = answerVisitorQuestion("Why did you migrate from Radix to Base UI?");
    expect(reply.answer).toContain("MUI team");
    expect(reply.answer).toContain("Core Web Vitals");
  });

  it("answers questions about Codebase Crypt hackathon build with verified links", () => {
    const reply = answerVisitorQuestion("Tell me about Codebase Crypt Kiroween hackathon");
    expect(reply.answer).toContain("https://codebase-crypt.vercel.app");
    expect(reply.citations[0]?.projectSlug).toBe("codebase-crypt");
  });

  it("answers questions about Relentless, D3 Code origin, and personal curiosities", () => {
    const relentlessReply = answerVisitorQuestion("What is Relentless?");
    expect(relentlessReply.answer).toContain("React Native Web");

    const d3Reply = answerVisitorQuestion("Why D3 Code and anime or RSI/ASI?");
    expect(d3Reply.answer).toContain("T3 Code");
    expect(d3Reply.answer).toContain("RSI/ASI");
  });

  it("handles AI engineering workflow queries", () => {
    const reply = answerVisitorQuestion("Tell me about your AI workflow");
    expect(reply.answer).toContain("3-stage");
    expect(reply.toolTrace).toContain("Read(src/data/workflow.ts)");
  });

  it("handles empty queries gracefully", () => {
    const reply = answerVisitorQuestion("   ");
    expect(reply.answer).toContain("Dinesh Katariya");
  });

  it("includes validateitnow.xyz URL when asked about Validateitnow", () => {
    const reply = answerVisitorQuestion("Tell me about Validateitnow");
    expect(reply.answer).toContain("https://validateitnow.xyz");
    expect(reply.citations[0]?.projectSlug).toBe("validateitnow");
  });
});
