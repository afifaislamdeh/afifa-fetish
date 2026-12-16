FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG SITE_URL
RUN npm run build && npm prune --omit=dev
USER node
EXPOSE 3000
CMD ["npm", "start"]
