import { z } from 'zod';

export const ROLES = ['admin', 'comercial', 'almacen'] as const;
export type Rol = (typeof ROLES)[number];

/** Los emails se guardan y se buscan siempre en minúsculas y sin espacios alrededor. */
const email = z.string('es obligatorio').trim().toLowerCase().min(1, 'es obligatorio');

/** Al entrar solo se mira que los datos estén. Si son correctos o no, lo decide el servicio. */
export const esquemaLogin = z.object({
  email,
  contrasena: z.string('es obligatoria').min(1, 'es obligatoria'),
});

export const esquemaCuentaNueva = z.object({
  nombre: z.string('es obligatorio').trim().min(1, 'es obligatorio'),
  email: email.pipe(z.email('no es un email válido')),
  contrasena: z
    .string('es obligatoria')
    .min(10, 'debe tener al menos 10 caracteres')
    // bcrypt ignora lo que pasa de 72 bytes. Una letra con tilde ocupa dos.
    .refine((texto) => Buffer.byteLength(texto) <= 72, 'es demasiado larga (máximo 72 bytes)'),
  rol: z.enum(ROLES, 'no es un rol válido'),
});

export type CuentaNueva = z.infer<typeof esquemaCuentaNueva>;
