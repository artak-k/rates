import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'src/tools/prisma/schema.prisma',
  migrations: {
    path: 'src/tools/prisma/migrations',
  },
  datasource: {
    url: env('RATES_DATABASE_URL'),
  },
});
