import { draftSchema, emptyResume, personalSchema, sampleResume } from "./resume";

describe("resume draft and validation", () => {
  test("accepts a valid sample with fictional contact details", () => {
    expect(personalSchema.safeParse(sampleResume.DadosPessoais).success).toBe(true);
    expect(sampleResume.DadosPessoais.Email).toMatch(/@example\.com$/);
  });
  test("rejects incomplete personal details but allows an empty saved draft", () => {
    expect(personalSchema.safeParse(emptyResume.DadosPessoais).success).toBe(false);
    expect(draftSchema.safeParse(emptyResume).success).toBe(true);
  });
  test("validates saved drafts without trusting malformed storage", () => {
    expect(draftSchema.safeParse({ DadosPessoais: {} }).success).toBe(false);
    expect(draftSchema.safeParse(JSON.parse(JSON.stringify(sampleResume))).success).toBe(true);
  });
});
