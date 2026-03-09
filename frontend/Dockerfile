FROM node:20 AS build
WORKDIR /app
COPY bugtracker-frontend/package*.json ./
RUN npm install
COPY bugtracker-frontend/ .
RUN npm run build


FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/bugtracker-frontend/browser /usr/share/nginx/html

EXPOSE 80
