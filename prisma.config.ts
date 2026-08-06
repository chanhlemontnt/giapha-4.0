import 'dotenv/config'
import { defineConfig, env } from 'prisma/config'

export default defineConfig({
    schema: 'prisma/schema.prisma',
    migrations: {
        path: 'prisma/migrations',
    },
    datasource: {
        // Ưu tiên dùng DIRECT_URL để chạy lệnh database, nếu không có mới dùng DATABASE_URL
        url: env('DIRECT_URL') || env('DATABASE_URL'),
    },
})