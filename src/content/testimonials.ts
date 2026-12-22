export type Testimonial = { name: string; role: string; text: string; rating: 1 | 2 | 3 | 4 | 5 };

/**
 * Depoimentos de clientes REAIS, com autorização para publicar.
 * Enquanto a lista estiver vazia, a seção de depoimentos não aparece no site.
 *
 * Exemplo de formato:
 * { name: "Nome do cliente", role: "Empresa · Cidade", text: "Depoimento real...", rating: 5 },
 */
export const testimonials: Testimonial[] = [];
