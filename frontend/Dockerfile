FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321

COPY package.json package-lock.json ./
RUN npm install --omit=dev

COPY dist ./dist

EXPOSE 4321

CMD ["node", "./dist/server/entry.mjs"]
