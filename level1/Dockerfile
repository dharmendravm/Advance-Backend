FROM node:22-alpine

WORKDIR /level1

COPY package*.json ./

RUN npm install

COPY . .

ENV MONGO_DB_USERNAME=admin \
    MONGO_DB_PWD=qwerty

EXPOSE 3000

CMD [ "node", "index.js" ]