// Assemble des noms de classes en ignorant les valeurs vides (équivalent minimal du `cn` de shadcn).
export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
