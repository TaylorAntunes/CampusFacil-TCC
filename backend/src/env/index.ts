import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['dev', 'test', 'production']).default('dev'),
  EMAIL_VERIFICATION_REQUIRED: z.enum(['true', 'false']).default('false'),
  JWT_SECRET: z.string(),
  CORS_ORIGIN: z.string().url().default('http://localhost:5173'),
  PORT: z.coerce.number().default(3333),
  HOST: z.string().default('127.0.0.1'),
})

const _env = envSchema.safeParse(process.env)

if (_env.success === false) {
  console.error('Invalid environment variables', _env.error.format())

  throw new Error('Invalid environment variables.')
}

export const env = _env.data
