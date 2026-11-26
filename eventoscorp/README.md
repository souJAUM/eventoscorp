# EventosCorp — protótipo arquitetural
Implementação demonstrativa independente baseada no PDF Arquitetura-Eventos-Corporativos, especialmente seções 2, 3, 4, 6 e 10. Não é o repositório original citado no PDF.

## Executar (Node.js 22.6 ou superior)
No terminal, dentro da pasta eventoscorp:
```sh
npm install
npm run dev
```
Abra http://localhost:3000. Senha de todos os perfis: evento2026.
- organizador@empresa.com.br: catálogo, criação de evento, relatórios e histórico de mensagens.
- recepcao@empresa.com.br: validação da credencial.
- qualquer outro e-mail @empresa.com.br: inscrição, consulta e cancelamento.

## Roteiro de apresentação
1. Entre como participante com quatro e-mails diferentes (um de cada vez). O evento inicial possui três vagas.
2. Consulte as inscrições após cada pedido: a API devolve HTTP 202 e protocolo, o barramento processa depois. O quarto participante entra na espera.
3. Cancele a inscrição do primeiro participante e consulte o quarto: ele foi promovido.
4. Copie a credencial do quarto, entre como recepcionista e valide duas vezes: a segunda tentativa é rejeitada.
5. Entre como organizador e consulte indicadores e histórico do barramento.
6. Em outro terminal, execute `npm test`: cenário em processo com 3.000 solicitações e 200 vagas, promoção FIFO, revogação e entrada única.

## Arquitetura
```mermaid
flowchart TD
 U[Interface web] --> G[Entrada HTTP / Gateway simplificado]
 G --> I[Identidade]
 G --> E[Eventos]
 G --> S[Inscrições]
 G --> C[Check-in]
 G --> R[Relatórios]
 E <--> B[Barramento em memória]
 S <--> B
 C <--> B
 B --> N[Notificações]
 B --> R
```
Os serviços não importam uns aos outros: composição injeta o barramento e chaves. Os tópicos públicos são versionados; a fila de inscrições é privada. Reserva síncrona em um processo, assinatura Ed25519, projeções assíncronas e cache local do catálogo.

## Limites da versão
Modo monolito modular em memória apenas. Dados e chaves desaparecem ao reiniciar. Não implementa Redis Streams, Lua, Docker distribuído, escalonamento real, JWT/SSO, rate limiting, envio real de e-mails, QR visual, sincronização offline entre totens, ou fitness functions completas. A interface usa credencial textual assinada; publicação é imediata na criação e datas são pré-definidas na interface. A camada HTTP é centralizada, e os serviços não têm todas as subdivisões internas do PDF. O teste fornecido é um teste de integração em processo, não medição de carga HTTP ou teste de produção. Os 53 testes e métricas do PDF não foram reproduzidos. Não publicar como sistema de produção.
