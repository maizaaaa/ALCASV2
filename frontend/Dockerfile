FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN ./node_modules/.bin/ng build

FROM nginx:alpine
RUN rm -rf /usr/share/nginx/html/*
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /tmp/dist/
RUN sh -c ' \
    if [ -d /tmp/dist/*/browser ]; then \
    cp -r /tmp/dist/*/browser/. /usr/share/nginx/html/; \
    else \
    cp -r /tmp/dist/*/. /usr/share/nginx/html/; \
    fi && \
    if [ -f /usr/share/nginx/html/index.csr.html ]; then \
    cp /usr/share/nginx/html/index.csr.html /usr/share/nginx/html/index.html; \
    fi && \
    chmod -R 755 /usr/share/nginx/html && \
    rm -rf /tmp/dist \
    '
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]