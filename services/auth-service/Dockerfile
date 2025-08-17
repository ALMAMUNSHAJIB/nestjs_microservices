
FROM node:20-alpine
WORKDIR /usr/src/app
COPY package.json pnpm-lock.yaml* ./
RUN npm install -g pnpm && pnpm install --prod
COPY . .
CMD ["node", "dist/main.js"]
