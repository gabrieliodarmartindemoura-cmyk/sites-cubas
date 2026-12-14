# Site — Cubas esculpidas e acabamentos em pedra

Site estático (HTML, CSS e JavaScript puro). Não precisa de banco de dados, PHP ou instalação.
Funciona em qualquer plano de hospedagem da Hostinger.

## Estrutura

```
index.html              Página do site
.htaccess               Cache, compressão e HTTPS (Hostinger/Apache)
robots.txt, sitemap.xml SEO
assets/js/config.js     ← TODOS os dados editáveis ficam aqui
assets/js/main.js       Comportamento (menu, galeria, formulário, WhatsApp)
assets/css/style.css    Visual (cores e fontes no topo do arquivo)
assets/video/           Vídeos dos projetos (qualidade original, sem recompressão)
assets/img/             Capas dos vídeos, imagens de apoio, favicon e imagem de compartilhamento
```

## 1. Antes de publicar: edite `assets/js/config.js`

Obrigatório:

- `contato.whatsapp` — somente números, com 55 e DDD. Ex.: `5511987654321`
- `contato.telefone` e `contato.telefoneLink`
- `contato.instagram` — só o usuário, sem @
- `contato.horarios`
- `empresa.nome`

Opcional: `empresa.logo` (coloque o arquivo em `assets/img/` e informe o caminho), `contato.endereco`,
`contato.mapsLink`, `contato.email`, textos de `sobre`, `servicos`, `mensagens` e `projetos`.
Campos vazios (`""`) não aparecem no site.

## 2. Troque o domínio

Substitua `https://www.seudominio.com.br` pelo seu domínio em:

- `index.html` (tag `canonical`)
- `robots.txt`
- `sitemap.xml`
- `assets/js/config.js` (`empresa.site`)

Para SEO, ajuste também o `<title>` e a `<meta name="description">` no topo do `index.html`
(o mesmo texto de `seo` no config).

## 3. Publicar na Hostinger

1. hPanel → **Sites** → **Gerenciador de arquivos** → pasta `public_html`.
2. Envie o arquivo `.zip` e use **Extrair**, ou envie todas as pastas e arquivos.
   O `index.html` deve ficar diretamente dentro de `public_html`.
3. Ative o SSL gratuito (hPanel → **Segurança** → **SSL**).
4. Depois do SSL ativo, abra o `.htaccess` e remova os `#` das 3 linhas de "Forçar HTTPS".

## Adicionar novos vídeos de projetos

1. Converta para MP4 (H.264) e coloque em `assets/video/`.
2. Coloque uma imagem de capa (JPG) em `assets/img/`.
3. Adicione um item em `projetos` no `config.js`. O primeiro item aparece em destaque na galeria.

## Como funciona o agendamento

O visitante preenche nome, serviço, data, horário e descrição. O site monta a mensagem e abre
`https://wa.me/SEUNUMERO?text=...`. Nenhum dado fica armazenado no site; a confirmação é feita
pela equipe no WhatsApp. Dias sem atendimento ficam em `agendamento.diasFechados` (0 = domingo).
