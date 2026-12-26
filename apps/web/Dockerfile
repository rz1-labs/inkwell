# Local development only. In production the web app runs on Vercel.
FROM node:24-slim

WORKDIR /app
RUN npm install --global pnpm@10.28.0

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

CMD ["pnpm", "dev"]
