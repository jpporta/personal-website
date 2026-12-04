# joaoporta.com

Site pessoal e currículo de João Pedro Pin Porta. HTML, CSS e um pouco de
JavaScript — nenhum framework, nenhum rastreador, nenhuma requisição a
terceiros: fontes e fotos saem do próprio domínio.

Duas luzes, escolhidas no cabeçalho e lembradas no navegador: **noite** (padrão)
e **dia**, que trocam a atmosfera e a fotografia do topo. O acento é o amarelo
do ipê — `--accent` — e tem um valor próprio para cada luz, para manter o
contraste: `#f2b705` na noite, `#855600` no dia.

## Estrutura

```
.
├── index.html          página única
├── 404.html            página de erro
├── styles.css          folha única, com tokens de cor em :root e [data-theme]
├── app.js              luz do site, menu em telas estreitas, foto ampliada
├── fonts/              Newsreader (texto) e Archivo (interface), woff2 self-hosted
├── img/                heróis (1700 px), folha de contato g01–g09 em -sm/-lg,
│                        sobre.webp, contato.webp e og.jpg (prévia 1200×630)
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

Todas as imagens do site são do arquivo pessoal do João. Saíram do álbum
compartilhado do iCloud, em JPEG de 2172–4641 px, e foram recortadas e
exportadas em WebP: heróis de 1700 px, miniaturas de 900 px para a folha de
contato e versões de 1800 px para a foto ampliada. Elas não são livres: não
reutilize sem pedir.

## Imagens e tema

- Cada foto da galeria tem `-sm` (grade) e `-lg` (lightbox), para a foto
  ampliada abrir em 1800 px em vez de repetir a miniatura. As legendas levam
  mês, ano e hora, como um arquivo.
- A prévia de link é `img/og.jpg`, 1200×630, com `og:image:width`/`height` e
  `twitter:card`: WebP e recorte quase quadrado não são confiáveis em LinkedIn e
  WhatsApp.
- O tema é aplicado por um `<script>` inline no `<head>`, antes do CSS, para não
  piscar claro e virar escuro. O `nginx.conf` libera exatamente esse script com
  um hash sha256; se o texto do script mudar, o hash precisa mudar junto.
- CSS e JS levam `?v=` na URL para furar cache depois de um deploy.
- Cache é definido com `expires`, nunca com `add_header` dentro de `location`:
  um `add_header` local faz o nginx parar de herdar o CSP e os demais
  cabeçalhos de segurança do servidor.

## Notas

- Acessibilidade: link de pular para o conteúdo, foco visível, `alt` em todas as
  fotos, contraste conferido nas duas luzes e respeito a `prefers-reduced-motion`.
- Uma única entrada animada na página (as linhas do topo e a foto), nada se
  movendo enquanto você rola.
- Sem cookies e sem analytics; a preferência de luz fica só no `localStorage`.
