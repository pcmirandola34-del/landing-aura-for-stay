# Dados do Aura: o que entrou e o que não foi repetido (23/12/2026)

Tudo o que a página afirma vem do que o Aura for Stay publica em auraforstay.com.br,
lido em 23/12/2026 (HTML, dicionários PT e EN que o site carrega, e a tela de checkout).
Quando o Aura mudar um preço, a lista `DADOS_DO_AURA` de
`scripts/conferir/roteiro.js` é o lugar único para atualizar a conferência.

## O que entrou

| Dado | Valor |
|---|---|
| Planos por mês | Start R$ 147, Core R$ 247 ("Mais escolhido"), Max R$ 397 |
| Planos por ano | R$ 1.570, R$ 2.670 e R$ 4.370 (economia de R$ 194, R$ 294 e R$ 394) |
| Onboarding assistido | R$ 197, taxa única e opcional |
| Channel manager | adicional de R$ 97 por mês, nos planos Core e Max, via Channex, com Airbnb, Booking, Expedia e mais 40 canais |
| Conta da comissão | diária de R$ 500 por OTA: R$ 425 para o dono e R$ 75 (15%) para a OTA; pelo site próprio, R$ 500. Na página, desde 24/12/2026 e a pedido do dono do projeto, a conta começa em R$ 1.000 com os mesmos 15%: R$ 850 e R$ 150 |
| Prazos | operando em 48 horas com onboarding; menos de 2 horas no setup básico |
| Suporte | chat e email em horário comercial em todos os planos; WhatsApp prioritário no Core e no Max |
| Contrato | mês a mês, sem fidelidade e sem multa |
| Depoimentos | Fabrício Decuzzi (The Barn, Santa Teresa, ES), Eduardo Marianelli (Cabana Horizon, Santa Teresa, ES) e Julio Lira (Cabin Folk, Pedra Azul, ES) |
| Dúvidas | as oito perguntas e respostas |
| Contato | WhatsApp 55 27 99727-4747 |
| Tela real | o print do módulo financeiro (`assets/telas/`) |

## O que o site do Aura diz e esta página não repete

1. **"Sem cartão de crédito para começar."** O checkout cobra na hora e não há teste
   grátis. A frase ficou de fora.
2. **18% de comissão** no título em inglês. A conta do próprio site usa 15% (R$ 75 em
   R$ 500). Ficou 15% nos dois idiomas.
3. **"Mobile app"** no housekeeping em inglês. O português não promete aplicativo. Vale
   o português.
4. **"Nenhuma ferramenta foi feita pensando na realidade de quem opera uma hospedagem
   boutique."** É superlativo sobre concorrentes, sem como provar. Saiu.
5. **Links de Termos e Privacidade** do checkout levam a páginas que não existem (404).
   A landing não aponta para eles; o problema está no checkout e foi relatado.
6. **"Nossa equipe responde em até 24 horas, sem script de vendas."** A equipe não tem
   prazo para responder. Em 24/12/2026 o dono do projeto pediu para tirar a promessa e
   trocar o texto por um convite a tirar dúvidas, no cartão de agendar.

## O que entrou com ressalva

- **"Cerca de 70% das hospedagens ainda operam sem sistema."** O Aura não cita fonte.
  A frase está no cartão final porque é o fecho deles; precisa de fonte ou de troca
  antes de ir ao ar ([TAREFAS.md](../TAREFAS.md)).
- **"Mais escolhido"** no Core: é como o Aura e o checkout dele marcam o plano.

## O que existe no Aura e não apareceu aqui

- Os adicionais Zee.lu (nota fiscal, R$ 49,90) e Homio CRM (R$ 79,90): estão no
  dicionário do site, mas desligados na página e escondidos no checkout.
- O comparativo com concorrentes: está no dicionário, sem tela.
- O email `aurastay.pms@gmail.com`: endereço pessoal de Gmail não combina com uma
  página da Homio. Fica o WhatsApp, até o usuário dizer qual email usar.
- As quatro fotos de ambiente (vista aérea, passarela, cabana, campo): a página usa
  desenhos em CSS no lugar, que pesam menos e mostram o produto.
- O print do módulo de serviços: mostra uma tela vazia ("Nenhum agendamento para este
  dia"). No lugar entrou um desenho.
