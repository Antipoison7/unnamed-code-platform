FROM oven/bun:1-alpine AS base
WORKDIR /frontend
COPY package*.json ./
RUN bun install

FROM base AS development
EXPOSE 3000
CMD ["bun", "run", "dev"]

FROM base AS build
COPY . .
RUN bun run build

