"use server";

import { categorizeCaseStudy } from "@/ai/flows/categorize-case-study";
import { z } from "zod";

const schema = z.object({
  content: z.string().min(1, { message: "O conteúdo não pode estar vazio." }),
});

export type FormState = {
  message: string;
  categories?: string[];
};

export async function getCategories(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = schema.safeParse({
    content: formData.get("content"),
  });

  if (!parsed.success) {
    return { message: parsed.error.errors[0].message };
  }

  try {
    const result = await categorizeCaseStudy({ content: parsed.data.content });
    if (result.categories && result.categories.length > 0) {
      return { message: "success", categories: result.categories };
    }
    return { message: "Nenhuma categoria foi sugerida." };
  } catch (e) {
    console.error(e);
    return { message: "Ocorreu um erro ao processar a solicitação." };
  }
}
