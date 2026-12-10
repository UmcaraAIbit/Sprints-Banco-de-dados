import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().email('Informe um e-mail válido.'),
  password: z.string().min(8, 'A senha deve ter no mínimo 8 caracteres.'),
  keepActive: z.boolean().optional().default(true),
});

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Informe seu nome completo.')
    .max(80, 'Nome muito longo.'),
  email: z.string().trim().email('Informe um e-mail válido.'),
  password: z.string().min(8, 'A senha deve ter no mínimo 8 caracteres.'),
});

export const createOrderSchema = z.object({
  address: z
    .string()
    .trim()
    .min(5, 'O endereço deve ter no mínimo 5 caracteres.')
    .max(200, 'O endereço deve ter no máximo 200 caracteres.'),
  notes: z
    .string()
    .trim()
    .max(300, 'As observações devem ter no máximo 300 caracteres.')
    .optional()
    .default(''),
  items: z
    .array(
      z.object({
        productId: z.string().min(1, 'Produto inválido.'),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1, 'Adicione ao menos um item ao carrinho.'),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum([
    'PENDING',
    'CONFIRMED',
    'PREPARING',
    'OUT_FOR_DELIVERY',
    'DELIVERED',
    'CANCELLED',
  ]),
});
