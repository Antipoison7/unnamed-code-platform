FROM oven/bun:1-alpine AS base
WORKDIR /backend
COPY package*.json ./
RUN bun install

FROM base AS development
EXPOSE 8070
CMD ["bun", "run", "dev"]

FROM base AS build
COPY . .
RUN bun run build

