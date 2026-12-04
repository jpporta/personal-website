# imagem final: nginx alpine + arquivos estáticos
FROM nginx:1.27-alpine

RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/site.conf

WORKDIR /usr/share/nginx/html
COPY index.html 404.html robots.txt sitemap.xml ./
COPY styles.css app.js ./
COPY assets ./assets
COPY cv ./cv
COPY fonts ./fonts
COPY img ./img

# o nginx roda como usuário próprio: garante leitura mesmo se o contexto vier 600
RUN chmod -R a+rX /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
