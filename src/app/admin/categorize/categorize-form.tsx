"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getCategories, type FormState } from "./actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Analisando..." : "Sugerir Categorias"}
        </Button>
    );
}


export function CategorizeForm() {
  const initialState: FormState = { message: "" };
  const [state, formAction] = useFormState(getCategories, initialState);

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Ferramenta de Categorização de Conteúdo</CardTitle>
        <CardDescription>
          Cole o texto de um estudo de caso abaixo e a IA irá sugerir as melhores categorias para ele.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent>
          <div className="grid w-full gap-1.5">
            <Label htmlFor="content">Conteúdo do Estudo de Caso</Label>
            <Textarea
              id="content"
              name="content"
              placeholder="Cole o seu texto aqui..."
              className="min-h-48"
              required
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-4">
          <SubmitButton />
          
          {state.message && state.message !== 'success' && (
            <Alert variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Erro</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}

          {state.categories && state.categories.length > 0 && (
            <div className="w-full space-y-2">
                <h4 className="font-semibold">Categorias Sugeridas:</h4>
                <div className="flex flex-wrap gap-2">
                    {state.categories.map((category, index) => (
                        <Badge key={index} variant="secondary">{category}</Badge>
                    ))}
                </div>
            </div>
          )}

        </CardFooter>
      </form>
    </Card>
  );
}
