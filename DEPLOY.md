# Publicar em um servidor próprio (VPS)

Funciona em qualquer VPS Linux (Ubuntu, Debian) com um domínio seu.

1. **DNS**: no site onde comprou o domínio, crie um registro `A` apontando o domínio (ex.: `tokens.seusite.com.br`) para o IP da VPS.
2. **Docker**: na VPS, instale com `curl -fsSL https://get.docker.com | sh`.
3. **Código**: `git clone https://github.com/Wendel1910/token-gateway && cd token-gateway`
4. **Configuração**: crie o arquivo `.env`:
   ```
   ADMIN_PASSWORD=uma-senha-forte
   DOMINIO=tokens.seusite.com.br
   ```
5. **Subir**: `docker compose up -d --build`. O HTTPS é emitido sozinho (portas 80 e 443 abertas no firewall).
6. Abra `https://SEU-DOMINIO/admin`, entre com a senha e cole as chaves da Anthropic e do Mercado Pago em Conexões.

Atualizar: `git pull && docker compose up -d --build`.

Backup do banco: `docker compose cp app:/data/data.db ./backup.db`.
