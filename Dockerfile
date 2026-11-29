# Builds and serves the docs site (apps/docs) as a Bun server via Nitro's `bun` preset.

FROM oven/bun:1.3.4 AS build
WORKDIR /app

# Whole repo is needed: bun.lock covers all workspaces, and the docs
# postinstall (fumadocs-mdx) reads apps/docs/content.
COPY . .
RUN bun install --frozen-lockfile
RUN cd apps/docs && bun run build

FROM oven/bun:1.3.4-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000

# Nitro bundles server dependencies into .output, so nothing else is needed.
COPY --from=build /app/apps/docs/.output ./.output

EXPOSE 3000
CMD ["bun", ".output/server/index.mjs"]
