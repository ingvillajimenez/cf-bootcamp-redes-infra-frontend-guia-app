FROM node:lts-slim

WORKDIR /app

COPY package*.json ./

RUN npm install

RUN apt-get update && apt-get install -y git
# install git

ENV CLOUDFLARE_API_TOKEN=my-super-fake-api-token
ENV CLOUDFLARE_ACCOUNT_ID=my-super-fake-account-id


COPY . .

EXPOSE 5173

CMD [ "npm", "run", "dev", "--", "--host" ]