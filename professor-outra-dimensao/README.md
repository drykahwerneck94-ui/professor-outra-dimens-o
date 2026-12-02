# Projeto: Professor em Outra Dimensão — FUNEC Riacho

Protótipo inicial em React + Vite + MindAR + Three.js.

## Rodar localmente
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Publicar na Vercel
Importe o repositório GitHub na Vercel. O preset Vite normalmente é detectado automaticamente. Build command: `npm run build`; output directory: `dist`.

## Marcador AR
O arquivo `public/markers/portal.mind` precisa ser compilado a partir da arte definitiva do símbolo de portal. Consulte `public/markers/README.txt`. A imagem impressa e a imagem usada para compilar o marcador precisam ser idênticas.

## Importante sobre o painel
O painel atual usa `localStorage` e é apenas uma demonstração local. Não é um painel seguro nem sincronizado entre dispositivos. Antes da confraternização, precisamos implementar autenticação e armazenamento remoto (por exemplo, Supabase) para que a alteração feita por você apareça no celular do presenteado.

## Próximas etapas
1. Finalizar o símbolo visual que será impresso na caneca.
2. Gerar `portal.mind`.
3. Implementar os objetos 3D e os toques interativos.
4. Criar painel administrativo protegido e banco de dados.
5. Gerar QR Code apontando para o endereço final da Vercel.
