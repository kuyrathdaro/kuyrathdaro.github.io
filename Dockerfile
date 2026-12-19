# Local development only. The live site is built and deployed by GitHub Actions.
FROM node:22-slim

WORKDIR /app

# Installed before copying the source, so code changes don't reinstall packages.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 4321
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
