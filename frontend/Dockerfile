# Node 20 slim
FROM node:20-slim

WORKDIR /app

# Install dependencies first for caching
COPY package.json package-lock.json* ./
RUN npm install

# Copy rest of frontend
COPY . .

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]