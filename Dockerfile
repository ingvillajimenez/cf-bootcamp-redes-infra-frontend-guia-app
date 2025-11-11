FROM node:lts-slim

WORKDIR /app

COPY package*.json ./

RUN npm install

# install git
RUN apt-get update && apt-get install -y git

# enviroment variables for wrangler deploy
# A request to the Cloudflare API
ENV CLOUDFLARE_API_TOKEN=my-super-fake-api-token
ENV CLOUDFLARE_ACCOUNT_ID=my-super-fake-account-id


COPY . .

EXPOSE 5173

CMD [ "npm", "run", "dev", "--", "--host" ]