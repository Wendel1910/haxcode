FROM node:24-slim
WORKDIR /app
COPY package.json server.js pages.js ./
ENV DB_PATH=/data/data.db
ENV PORT=8080
RUN mkdir -p /data
EXPOSE 8080
CMD ["node", "server.js"]
