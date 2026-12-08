# Links curtos — Eu Sou a Mudança

Endereço: https://redirect.eusouamudanca.com/

- Cada link é um arquivo em `links/<final-do-link>.json`. O nome do arquivo é o final do link: `links/natal.json` vira `redirect.eusouamudanca.com/natal`.
- Painel para ver, copiar, criar e editar: https://redirect.eusouamudanca.com/painel/
- Para criar, editar ou excluir é preciso estar logado no GitHub com acesso à organização.
- Os UTMs salvos no link sempre valem. Parâmetros que chegam no clique (fbclid, gclid etc.) são repassados ao destino.
- Cada clique envia o evento `link_curto` ao GTM-NWSN84T5, com o campo `link_slug`.
