from node:alpine

workdir /app


copy package.json ./
RUN npm install
copy . ./
EXPOSE 3000
CMD ["npm", "start"]

