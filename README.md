# joaoporta.com

Site pessoal e currículo de João Pedro Pin Porta. HTML, CSS e um pouco de
JavaScript — nenhum framework, nenhum rastreador, nenhuma requisição a
terceiros: fontes e fotos saem do próprio domínio.

Duas luzes, escolhidas no cabeçalho e lembradas no navegador: **dia** (padrão) e
**noite**, que trocam a atmosfera e a fotografia do topo.

## Estrutura

```
.
├── index.html          página única
├── 404.html            página de erro
├── styles.css          folha única, com tokens de cor em :root e [data-theme]
├── app.js              luz do site, menu em telas estreitas, foto ampliada
├── fonts/              Newsreader (texto) e Archivo (interface), woff2 self-hosted
├── img/                hero-day, hero-night e a série g01–g11 em WebP
├── cv/                 currículos em PDF, português e inglês
├── assets/cloud.svg    favicon
├── robots.txt · sitemap.xml
├── nginx.conf          servidor estático: gzip, cache, CSP e headers de segurança
├── Dockerfile          nginx:1.27-alpine com os arquivos
└── docker-compose.yml  publica na rede `web` do Traefik do VPS
```

## Rodar local

```bash
python3 -m http.server 8123 --bind 127.0.0.1
# http://127.0.0.1:8123
```

## Publicar no VPS

```bash
docker compose up -d --build
```

O `docker-compose.yml` declara o router do Traefik já instalado em
`/opt/stacks/traefik`: hosts `joaoporta.com` e `www.joaoporta.com`, entrypoint
`websecure`, certificado pelo resolver `letsencrypt`, middleware
`secure-headers@file` e a rede externa `web`. O entrypoint `web` do Traefik já
redireciona HTTP para HTTPS.

## De onde vêm as informações

Experiência, formação e idiomas seguem o perfil do LinkedIn
([in/jpporta](https://www.linkedin.com/in/jpporta/)), conferido em dezembro de
2026. Os números citados (três vezes menos tempo de resposta, 90% menos deploy
manual, Lighthouse 97) vêm do currículo em
[github.com/jpporta/resume](https://github.com/jpporta/resume) e dos relatos de
cada projeto.

## Sobre as fotografias

Todas as imagens do site são do arquivo pessoal do João, reduzidas para uso na
web. Elas não são livres: não reutilize sem pedir.

## Notas

- Acessibilidade: link de pular para o conteúdo, foco visível, `alt` em todas as
  fotos, contraste conferido nas duas luzes e respeito a `prefers-reduced-motion`.
- Uma única entrada animada na página (as linhas do topo e a foto), nada se
  movendo enquanto você rola.
- Sem cookies e sem analytics; a preferência de luz fica só no `localStorage`.
