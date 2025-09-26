FROM node:16-alpine

WORKDIR /home/palak09/DockerAssignment/frontendend

ENV BACKEND_URL=http://0.0.0.0:4000

COPY . .

RUN npm install

ENTRYPOINT [ "npm" ]

CMD [ "start" ]