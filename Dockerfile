FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --production

COPY . .

# Create uploads directory
RUN mkdir -p media-uploads

EXPOSE 5000

CMD ["node", "bin/www"]
