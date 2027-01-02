import type { ContentDocument } from './types';

/**
 * Títulos curtos para a aba do navegador e para o Google (até 52 caracteres,
 * antes do sufixo da marca). O título completo continua sendo o H1 da página.
 */
export const metaTitles: Readonly<Record<string, string>> = {
  'focus-9-novembro-selic-13-75-fim-de-2026-mercado-nao-ve-mais-corte':
    'Focus: Selic de 13,75% no fim de 2026, sem corte',
  'focus-3-novembro-selic-13-50-fim-de-2026-dolar-r-5-34-copom-decide-dia-4':
    'Focus: Selic de 13,50% e dólar a R$ 5,34 em 2026',
  'lula-garante-programas-sociais-no-4o-mandato-bolsa-familia-paga-r-691-e-novembro-comeca-dia-16':
    'Lula mantém programas sociais no 4º mandato',
  'garantia-safra-bahia-inscricao-21-outubro-2026':
    'Garantia-Safra Bahia: inscrição termina em 21/10',
  'ir-2026-restituicoes-41-bilhoes-como-consultar':
    'IR 2026: R$ 41 bilhões restituídos; como consultar',
  'bolsa-familia-outubro-antecipado-21-de-outubro':
    'Bolsa Família: outubro antecipado para 21/10',
  // Calculadoras (títulos alinhados às buscas do Search Console)
  inss: 'Calculadora INSS 2026: quanto sai do seu salário?',
  'prazo-prorrogacao-auxilio-inss':
    'Auxílio do INSS acabando? Saiba quando prorrogar',
  'bolsa-familia': 'Bolsa Família 2026: simule quanto sua família recebe',
  'tesouro-selic': 'Tesouro Selic: simule quanto rende, já com IR',
  'das-mei-atraso': 'DAS do MEI atrasado? Calcule a multa e regularize',
  periculosidade: 'Calculadora de periculosidade: 30% e reflexos',
  insalubridade: 'Calculadora de insalubridade: 10%, 20% ou 40%',
  pis: 'Calculadora PIS/Pasep 2026: valor do abono',
  'decimo-proporcional': 'Calculadora de 13º proporcional 2026',
  cdi: 'Simulador CDI: quanto rende 100% do CDI',
  'plr-ppr-liquido': 'Calculadora PLR e PPR líquido com IR 2026',
  'ferias-proporcionais': 'Calculadora de férias proporcionais com 1/3',
  'retroativos-inss': 'Retroativos do INSS: calcule os atrasados',
  'reajuste-aluguel': 'Reajuste de aluguel: calcule pelo IGP-M ou IPCA',
  'salario-por-hora': 'Salário por hora: calcule o valor da sua hora',
  // Guias
  'prorrogacao-do-auxilio-por-incapacidade-temporaria-quando-e-como-pedir':
    'Prorrogação do auxílio-doença: quando e como pedir',
  'auxilio-por-incapacidade-temporaria-valor-carencia-e-como-pedir':
    'Auxílio-doença do INSS: valor, carência e pedido',
  'retroativos-do-inss-o-que-sao-e-como-conferir-o-pagamento':
    'Retroativos do INSS: como calcular e conferir',
  'pericia-medica-do-inss-como-funciona-e-como-se-preparar':
    'Perícia do INSS: como funciona e como se preparar',
  'aposentadoria-por-idade-regras-valor-e-como-pedir':
    'Aposentadoria por idade: regras, valor e pedido',
  'qualidade-de-segurado-e-carencia-no-inss-como-funciona':
    'Qualidade de segurado e carência no INSS',
  'como-contar-prazos-dias-corridos-e-dias-uteis':
    'Como contar prazos: dias corridos e dias úteis',
  'ipva-como-calcular-valor-venal-aliquota-e-parcelas':
    'IPVA: como calcular valor venal, alíquota e parcelas',
  'vale-transporte-como-funciona-o-desconto-de-6':
    'Vale-transporte: desconto de 6% e parte da empresa',
  'adicional-de-insalubridade-como-calcular-os-graus':
    'Insalubridade: como calcular os graus de 10 a 40%',
  'adicional-de-periculosidade-quem-recebe-e-como-calcular':
    'Periculosidade: quem recebe e como calcular 30%',
  'banco-de-horas-como-funciona-e-como-calcular-o-saldo':
    'Banco de horas: prazos e como calcular o saldo',
  'salario-maternidade-quem-recebe-e-como-calcular':
    'Salário-maternidade: quem recebe e quanto',
  'como-calcular-a-pensao-alimenticia-percentual-e-base':
    'Pensão alimentícia: percentual, base e desconto',
  'pro-labore-como-calcular-inss-e-imposto-de-renda':
    'Pró-labore: INSS de 11% e Imposto de Renda',
  'mei-passou-do-limite-de-r-81-mil-o-que-acontece':
    'MEI passou de R$ 81 mil: o que acontece',
  'cdi-o-que-e-e-como-calcular-o-rendimento':
    'CDI: o que é e como calcular o rendimento',
  'plr-como-funciona-e-como-calcular-o-imposto':
    'PLR: como funciona e como calcular o imposto',
  'como-consultar-a-restituicao-do-imposto-de-renda':
    'Como consultar a restituição do Imposto de Renda',
  'como-consultar-saldo-e-extrato-do-fgts':
    'Como consultar saldo e extrato do FGTS',
  'como-consultar-valores-a-receber-no-banco-central':
    'Valores a Receber do Banco Central: como resgatar',
  'como-usar-o-meu-inss-e-consultar-o-cnis':
    'Meu INSS: como consultar o CNIS passo a passo',
  'como-usar-o-pix-com-seguranca': 'Como usar o Pix com segurança',
  'saque-aniversario-do-fgts-como-funciona':
    'Saque-aniversário do FGTS: como funciona',
  'como-consultar-a-situacao-do-cpf':
    'Como consultar a situação do CPF e regularizar',
  'como-acessar-a-carteira-de-trabalho-digital':
    'Carteira de Trabalho Digital: como acessar',
  'como-criar-e-aumentar-o-nivel-da-conta-govbr':
    'Conta gov.br: como criar e subir de nível',
  'como-emitir-o-das-do-mei-e-fazer-a-declaracao-anual':
    'Como emitir o DAS do MEI e a DASN-SIMEI',
  'como-dar-baixa-no-mei': 'Como dar baixa no MEI e o que fazer com dívidas',
  'como-ler-o-extrato-bancario-e-contestar-cobrancas':
    'Como ler o extrato bancário e contestar cobranças',
  'como-montar-um-orcamento-mensal-simples':
    'Orçamento mensal simples: regra 50-30-20',
  'como-cancelar-assinaturas-e-compras-online':
    'Como cancelar assinaturas e compras online',
  'como-calcular-o-salario-liquido': 'Como calcular o salário líquido em 2026',
  'como-calcular-ferias-passo-a-passo':
    'Como calcular férias: 1/3, venda de 10 dias',
  'como-calcular-o-13o-salario':
    'Como calcular o 13º salário: parcelas e descontos',
  'como-calcular-a-rescisao-sem-justa-causa':
    'Como calcular a rescisão sem justa causa',
  'como-calcular-horas-extras-e-dsr':
    'Como calcular horas extras com adicional e DSR',
  'como-pedir-o-seguro-desemprego':
    'Como pedir o seguro-desemprego: prazo e valor',
  'como-abrir-um-mei-passo-a-passo':
    'Como abrir um MEI: requisitos e custo mensal',
  'mei-das-em-atraso-como-regularizar':
    'DAS do MEI em atraso: como regularizar',
  'tabela-do-imposto-de-renda-2026-na-folha':
    'Tabela do Imposto de Renda 2026 na folha',
  'como-funciona-o-desconto-do-inss':
    'Desconto do INSS: faixas, teto e exemplos',
  'cdb-lci-lca-ou-tesouro-selic-qual-escolher':
    'CDB, LCI, LCA ou Tesouro: qual rende mais em 2026?',
  'poupanca-ou-cdb-qual-rende-mais': 'Poupança ou CDB: qual rende mais?',
  'juros-compostos-na-pratica': 'Juros compostos na prática, com exemplos',
  'financiamento-sac-ou-price-qual-escolher':
    'Financiamento SAC ou Price: qual escolher',
  'como-sair-do-endividamento-passo-a-passo':
    'Como sair do endividamento passo a passo',
  'bolsa-familia-como-consultar-e-quanto-recebe':
    'Bolsa Família: como consultar e quanto recebe',
  'bpc-loas-quem-tem-direito-e-como-pedir':
    'BPC/LOAS: quem tem direito e como pedir',
  'abono-salarial-pis-pasep-quem-tem-direito':
    'PIS/Pasep 2026: quem tem direito, valor e saque',
  'quanto-custa-um-funcionario-clt': 'Quanto custa um funcionário CLT',
  'simples-nacional-e-fator-r-como-pagar-menos-imposto':
    'Simples Nacional e Fator R: como pagar menos',
  // Notícias
  'bolsa-familia-1-09-milhao-de-familias-saem-em-janeiro-de-2027-68-por-renda-acima-do-limite':
    'Bolsa Família: 1,09 milhão de famílias saem',
  'poupanca-rendeu-8-24-em-2026-cdb-e-tesouro-selic-ficaram-perto-de-11-5-por-cento':
    'Poupança rendeu 8,24% em 2026; CDB passou de 11%',
  'inmet-aviso-tempestade-21-estados-2-1-calor-vermelho-ate-5-1':
    'Inmet: tempestade em 21 estados e calor no Norte',
  'pacote-fiscal-vale-desde-1-1-2027-o-que-vem-em-marco-e-abril':
    'Pacote fiscal: o que vale desde 1º/1 e o que vem',
  'simples-nacional-res-cgsn-200-cbs-e-ibs-so-em-1-de-marco-e-regime-de-caixa-acaba':
    'Simples: CBS e IBS só em 1º/3/2027 (CGSN 200)',
  'stf-adia-cbs-e-ibs-para-1-de-marco-de-2027-pis-e-cofins-seguem-em-janeiro-e-fevereiro':
    'STF adia CBS e IBS para 1º de março de 2027',
  'mp-1412-etanol-subvencao-limitada-a-r-1-2-bi-so-produtores-habilitados-pela-anp':
    'MP 1.412: subvenção ao etanol só a habilitados ANP',
  'lei-15621-copa-feminina-2027-isenta-tributos-ate-2029-e-bens-ate-us-2200':
    'Lei 15.621 isenta tributos da Copa Feminina 2027',
  'chuva-no-sul-ate-4-de-janeiro-rs-tem-100-a-200-mm-e-178-ocorrencias':
    'Chuva no Sul até 4/1: RS terá 100 a 200 mm',
  'lei-15-619-alerta-pri-celular-desaparecidos-sancionada-operadoras-envio-gratuito':
    'Lei 15.619: alerta no celular para desaparecidos',
  'lei-15-620-minha-casa-minha-vida-prioridade-criancas-com-cancer-vale-em-180-dias':
    'Lei 15.620: Minha Casa e câncer infantil',
  'mei-retorno-ao-simei-ate-29-1-limite-sobe-a-r-110-mil-e-das-de-dezembro-vence-20-1':
    'MEI: volta ao Simei até 29/1 e limite de R$ 110 mil',
  'stf-julga-ate-8-1-limite-das-decisoes-individuais-placar-2-a-1-vista-de-mendonca':
    'STF julga limite às decisões individuais até 8/1',
  'feriados-2027-dez-nacionais-tres-caem-no-sabado-carnaval-em-8-e-9-de-fevereiro':
    'Feriados 2027: 10 nacionais e Carnaval em 8 e 9/2',
  'lei-15602-sus-distribuira-cordao-de-girassol-para-pessoas-com-deficiencias-ocultas':
    'Cordão de girassóis no SUS: Lei 15.602',
  'lei-15616-streaming-sancionada-condecine-cota-brasileira-vetos':
    'Lei do streaming sancionada: Lei 15.616 e vetos',
  'lei-15617-bndes-inovacao-fat-tr-prorrogada-ate-2030':
    'Lei 15.617 prorroga TR do FAT no BNDES até 2030',
  'lei-15599-prorroga-ate-2031-isencao-do-afrmm-para-cargas-no-norte-e-nordeste':
    'Isenção do AFRMM vai até 2031: Lei 15.599',
  'bc-emprestimo-no-pix-exige-autorizacao-e-espera-de-24-horas-a-partir-de-1-de-julho-de-2027':
    'Empréstimo no Pix só com autorização prévia',
  'lei-15600-safristas-mantem-bolsa-familia-renda-do-contrato-de-safra-fora-do-calculo':
    'Lei 15.600 mantém Bolsa Família de safrista',
  'subvencoes-aos-combustiveis-somam-r-52-1-bi-e-tesouro-fala-em-retirada-futura':
    'Subvenção a combustíveis soma R$ 52,1 bi em 2026',
  'copom-2027-oito-reunioes-primeira-decisao-em-27-de-janeiro':
    'Copom 2027: 8 reuniões e decisão em 27/1',
  'deficit-primario-novembro-r-9-1-bi-cai-55-e-acumulado-do-ano-fica-em-r-47-bi':
    'Déficit primário cai 55% em novembro, a R$ 9,1 bi',
  'lei-15607-educacao-financeira-vira-tema-obrigatorio-no-ensino-fundamental-e-medio':
    'Lei 15.607: educação financeira nas escolas',
  'lei-15615-sus-assistencia-integral-vitimas-de-queimaduras-vetos':
    'Lei 15.615: SUS integral para vítimas de queimaduras',
  'abono-salarial-239-mil-saques-pendentes-prazo-termina-em-30-12-r-263-milhoes':
    'Abono Salarial 2026: saque vai até 30/12',
  'posse-5-de-janeiro-gramado-sem-grades-50-mil-no-congresso-e-500-mil-na-esplanada':
    'Posse de 5/1: sem grades e 50 mil no gramado',
  'senado-elege-mesa-em-1-2-54-senadores-tomam-posse-presidente-precisa-de-41-votos':
    'Senado elege presidente em 1º/2: vitória exige 41',
  'esplanada-dos-ministerios-fechada-de-30-12-a-6-1-revista-obrigatoria-posse':
    'Esplanada fechada de 30/12 a 6/1, com revista',
  'igp-m-dezembro-0-43-fecha-2026-em-6-73-aluguel-de-r-2-000-vai-a-r-2-134-60':
    'IGP-M de dezembro: 0,43% e 6,73% em 12 meses',
  'bancos-fecham-31-12-e-1-1-e-voltam-em-4-1-pix-funciona-normalmente':
    'Bancos fecham 31/12 e 1º/1 e voltam em 4/1',
  'bolsa-familia-janeiro-18-a-21-fevereiro-15-a-18-novo-modelo-em-marco':
    'Bolsa Família: janeiro paga de 18 a 21/01',
  'inss-calendario-janeiro-2027-25-1-a-5-2': 'INSS paga janeiro de 25/1 a 5/2',
  'enamed-2027-prova-16-de-maio-inscricoes-6-1-a-1-2':
    'Enamed 2027: prova em 16/5, inscrições até 1/2',
  'decreto-13219-salario-minimo-r-1743-a-partir-de-1-1-2027':
    'Salário mínimo de 2027 será de R$ 1.743',
  'recesso-parlamentar-comissao-representativa-23-12-a-1-2-2027':
    'Recesso do Congresso vai de 23/12 a 1º/02/2027',
  'lei-15618-sancionada-sem-vetos-motoristas-profissionais-e-agro-carga-acima-do-limite-em-propriedade':
    'Lei 15.618 vale: padrão do fabricante a motoristas',
  'mp-1407-mega-da-virada-premio-r-1-bilhao-regra-de-3-11-aposta-ate-31-12':
    'MP 1.407 e Mega da Virada: prêmio segue em R$ 1 bi',
  'ibovespa-fecha-2026-em-168-1-mil-pontos-alta-de-4-33-no-ano-dolar-a-r-5-73-em-30-12':
    'Ibovespa fecha 2026 em alta de 4,33%; dólar R$ 5,73',
  'ibovespa-fecha-28-12-em-166-995-pontos-estavel-dolar-sobe-0-56-a-r-5-68':
    'Ibovespa fica estável e dólar sobe a R$ 5,68',
  'ibovespa-fecha-22-12-em-165-9-mil-pontos-com-queda-de-0-86-e-dolar-fica-em-r-5-65':
    'Ibovespa cai 0,86% e dólar fica em R$ 5,65',
  'stf-dino-destaque-reforma-tributaria-plenario-fisico-1-de-marco-segue-valendo':
    'Dino leva adiamento da reforma ao plenário do STF',
  'mei-perdao-pgfn-regularize-conferir-ate-10-1-2027':
    'Perdão do MEI: conferir no Regularize até 10/01',
  'mais-cultura-nas-escolas-pl-533-2024-vai-a-sancao':
    'Mais Cultura nas Escolas (PL 533) vai à sanção',
  'mp-1408-brb-caixa-emprestimo-r-3-bi-e-fundo-de-reserva-para-depositos':
    'MP 1.408 cria regime para depósitos do BRB',
  'bombas-combustiveis-conmetro-novas-regras-inmetro-prazo-2031':
    'Bombas de combustível: troca até 2031',
  'camara-aprova-pl-805-obsolescencia-programada-direito-ao-reparo-vai-a-sancao':
    'PL 805 aprovado: direito ao reparo vai à sanção',
  'encceja-2026-resultados-individuais-21-12-como-consultar-e-pedir-certificado':
    'Encceja 2026: resultado e certificado',
  'direito-ao-reparo-pl-805-camara-pauta-21-12-multa-ate-r-50-milhoes':
    'Direito ao reparo: PL 805 na pauta da Câmara',
  'bpc-cadunico-formulario-de-impossibilidade-prazo-vai-a-31-12-2027':
    'BPC: prazo do CadÚnico vai a 31/12/2027',
  'comercio-130-mil-vagas-temporarias-natal-2026-cndl-spc':
    'Comércio: 130 mil vagas temporárias no fim do ano',
  'natal-2026-77-por-cento-deixam-compras-para-a-ultima-semana-troca-e-arrependimento':
    'Natal: prazo de troca e arrependimento nas compras',
  'camara-adia-marco-legal-da-ia-para-2027-relator-mantem-multa-de-ate-2-do-faturamento':
    'Câmara adia o marco legal da IA para 2027',
  'lc-242-sancionada-passagens-aereas-cultura-ir-csll-1-1-2027':
    'LC 242: cultura sem IR e CSLL e passagem aérea',
  'marco-legal-da-ia-camara-pode-votar-em-21-12-o-que-o-texto-preve':
    'Marco legal da IA: votação marcada para 21/12',
  'plano-financiamento-2027-divida-publica-ate-r-11-5-tri':
    'Dívida pública pode ir a R$ 11,5 tri em 2027',
  'ibs-e-cbs-produtor-rural-pode-adiar-senado-plp-342':
    'IBS e CBS no campo: imposto pode ser adiado',
  'mortes-de-bebes-por-virus-sincicial-caem-38-em-2026':
    'Vírus sincicial: mortes de bebês caem 38,6%',
  'congresso-derruba-17-vetos-reajuste-de-8-judiciario-mpu':
    'Vetos derrubados: reajuste de 8% no Judiciário',
  'ibovespa-dolar-17-12-bolsa-165-mil-dolar-r-5-67':
    'Dólar fecha a R$ 5,67 e Ibovespa sobe em 17/12',
  'ibovespa-dolar-18-12-dolar-cai-0-31-a-r-5-66-bolsa-estavel-165-mil':
    'Dólar fecha a R$ 5,66 e Ibovespa estável em 18/12',
  'minha-casa-minha-vida-conselho-fgts-juros-teto-290-mil':
    'Minha Casa, Minha Vida: teto de R$ 290 mil',
  'bc-neon-471-mil-chaves-pix-dados-cadastrais-expostos':
    'BC: dados de 471 mil chaves Pix da Neon expostos',
  'cmn-reduz-juros-minha-casa-minha-vida-faixa-3-fundo-social-30-12':
    'CMN corta juros do Minha Casa, Minha Vida na faixa 3',
  'orcamento-2027-comissao-aprova-bolsa-familia-r-16-7-bi':
    'Orçamento 2027: R$ 16,7 bi ao Bolsa Família',
  'credito-2027-bc-corta-previsao-para-7-1-por-cento':
    'BC corta previsão de crédito em 2027 para 7,1%',
  'atendimento-presencial-para-idosos-cdh-aprova-pl-1159':
    'Atendimento presencial para idosos: o que muda',
  'mp-das-bets-fazenda-admite-devolver-outorga-de-30-milhoes':
    'Bets: Fazenda admite devolver outorga de R$ 30 mi',
  'forca-nacional-do-sus-lei-sancionada-pl-351-2019':
    'Força Nacional do SUS vira lei: o que muda',
  'stf-julga-cbs-em-2027-plenario-virtual-ate-18-12':
    'STF julga CBS em 2027 até 18/12',
  'plano-do-brb-separa-r-24-bilhoes-o-que-muda-para-clientes':
    'BRB: plano separa R$ 24 bilhões; o que muda',
  'lula-confirma-ministros-da-defesa-e-da-saude-para-2027':
    'Lula confirma ministros da Defesa e da Saúde',
  'rede-nacional-de-dados-em-saude-senado-aprova-vai-a-sancao':
    'Dados de saúde do SUS: lei vai à sanção',
  'escala-5x2-stf-8-a-2-resultado-final-8h24':
    'Escala 5x2: STF confirma por 8 a 2',
  'receita-medica-com-desenhos-no-sus-a-partir-de-janeiro':
    'SUS terá receita com desenhos em janeiro',
  'exames-do-sus-politica-de-diagnostico-pl-5478-vai-a-sancao':
    'Exames do SUS: nova política vai à sanção',
  'bc-preve-inflacao-5-5-em-2026-e-pib-de-0-7-em-2027':
    'BC: inflação de 5,5% e PIB de 0,7% em 2027',
  'estatuto-do-aprendiz-camara-aprova-pl-6461-vai-a-sancao':
    'Estatuto do Aprendiz vai à sanção',
  'minha-casa-minha-vida-cancer-infantil-prioridade-pl-5621':
    'Minha Casa: prioridade a criança com câncer',
  'ldo-2027-sancionada-lei-15623-meta-de-r-73-2-bi-e-veto-a-emendas-de-bancada-ate-31-1':
    'LDO 2027 sancionada: meta de R$ 73,2 bi e vetos',
  'ldo-2027-aprovada-meta-de-r-73-2-bi-o-que-nao-pode-ser-cortado':
    'LDO 2027: meta de R$ 73,2 bi e o que fica protegido',
  'contas-externas-novembro-2026-deficit-de-us-4-4-bi-investimento-direto-de-us-11-3-bi':
    'Contas externas: déficit de US$ 4,4 bi em novembro',
  'orcamento-2027-aprovado-r-7-5-trilhoes-vai-a-sancao':
    'Congresso aprova Orçamento de 2027: R$ 7,5 tri',
  'orcamento-2027-votacao-17-12-salario-minimo-r-1-743':
    'Orçamento 2027 em voto: mínimo de R$ 1.743',
  'reajuste-servidores-camara-dpu-tcu-vai-a-sancao-2026':
    'Reajustes na Câmara, DPU e TCU vão à sanção',
  'plp-321-senado-aprova-61-a-8-catadores-aereas-regionais-vai-a-sancao':
    'PLP 321 passa no Senado e vai à sanção',
  'cozinhas-industriais-pl-6601-jornada-minima-6-horas-vai-a-sancao':
    'Cozinha industrial: jornada mínima vai à sanção',
  'desenrola-3-0-vai-a-sancao-dividas-ate-r-10-mil-meis':
    'Desenrola 3.0 vai à sanção com MEIs',
  'contas-de-politicos-camara-aprova-pl-2720-vai-a-sancao':
    'Conta para políticos vai à sanção',
  'suplementos-alimentares-camara-aprova-pl-5229-vai-ao-senado':
    'Whey e creatina: Câmara aprova novas regras',
  'imposto-de-12-sobre-exportacao-de-petroleo-prorrogado-60-dias':
    'Petróleo: imposto de 12% mantido por 60 dias',
  'aposentadoria-rural-dona-de-casa-pl-2047-comissao-aprova':
    'Aposentadoria rural: "do lar" não barra pedido',
  'ibovespa-dolar-16-12-bolsa-sobe-0-7-dolar-r-5-77':
    'Ibovespa sobe 0,70% e dólar fica em R$ 5,77',
  'mercados-digitais-pl-4675-senado-aprova-39-a-34-vai-a-sancao':
    'Big techs: Senado aprova regras do Cade',
  'cadunico-2027-renda-de-ate-r-871-50-por-pessoa-gas-do-povo-e-tarifa-social':
    'CadÚnico 2027: renda de até R$ 871,50 por pessoa',
  'lei-15588-sancionada-lci-lca-ir-5-o-que-vale-em-2027':
    'Lei sancionada: IR de 5% em LCI e LCA em 2027',
  'ultraprocessados-alerta-alto-potencial-cancerigeno-pl-2722':
    'Ultraprocessados: alerta de câncer no rótulo',
  'fluxo-cambial-2026-superavit-us-25-bi-ate-11-12':
    'Fluxo cambial: US$ 25,3 bi em 2026 até 11/12',
  'cobranca-de-dividas-limite-2-mensagens-por-dia-pl-3221':
    'Cobrança de dívida: limite de 2 mensagens por dia',
  'cbs-ibs-2027-novos-prazos-de-pagamento':
    'CBS e IBS: novos prazos de pagamento em 2027',
  'anvisa-suspende-insumos-canetas-manipuladas-270-dias':
    'Anvisa suspende insumo de caneta manipulada',
  'copa-feminina-2027-senado-aprova-isencao-de-r-123-milhoes':
    'Copa Feminina: isenção de R$ 123,97 milhões',
  'ibge-ruas-calcada-iluminacao-arvores-por-trecho-censo-2022':
    'IBGE: veja calçada e luz por trecho de rua',
  'camara-aprova-plp-321-catadores-aviacao-regional-vai-ao-senado':
    'PLP 321: catadores e voo regional vão ao Senado',
  'trabalho-domestico-mulheres-19-7-horas-semana-ibge':
    'IBGE: mulheres gastam 19,7 h por semana em casa',
  'sistema-de-pagamentos-marco-legal-pl-2926-vai-a-sancao':
    'Sistema de pagamentos ganha nova regra no Senado',
  'incentivo-a-reciclagem-permanente-pl-1361-vai-a-sancao':
    'Reciclagem: empresas poderão abater 4% do IR',
  'contas-de-politicos-senado-aprova-42-a-30-volta-a-camara':
    'Conta para políticos passa no Senado por 42 a 30',
  'cbs-cartilha-receita-cashback-100-gas-luz-sem-cadastro':
    'Cartilha da CBS: cashback de 100% no gás e luz',
  'alerta-por-celular-para-desaparecidos-pl-3543-vai-a-sancao':
    'Desaparecidos terão alerta por celular gratuito',
  'criptoativos-dinheiro-do-cliente-separado-pl-4932-vai-a-sancao':
    'Cripto: saldo do cliente separado da corretora',
  'politica-industrial-preferencia-nacional-ate-30-por-cento-sancao':
    'Indústria nacional pode ter preferência de 30%',
  'desenrola-3-0-camara-aprova-mp-por-365-votos-vai-ao-senado':
    'Desenrola 3.0 passa na Câmara e vai ao Senado',
  'escala-5x2-comeca-16-12-stf-maioria-42-horas':
    'Escala 5x2 começa em 16/12 com 42 horas',
  'verao-2027-el-nino-calor-acima-da-media-e-chuva-forte-no-sul-e-sudeste':
    'Verão 2027: calor e chuva acima da média no Sul e SE',
  'temporal-inmet-alerta-laranja-16-12-sp-mg-rj-pr':
    'Alerta laranja de temporal em 16/12 no Sudeste',
  'sistema-s-retencao-vai-a-7-e-pode-cortar-300-mil-vagas-do-senai':
    'Sistema S: retenção vai a 7% e corta vagas do Senai',
  'orcamento-2027-receita-sobe-r-15-1-bi-cide-digital-csll-bancos':
    'Orçamento 2027: mais R$ 15,1 bi de receita',
  'congresso-remarca-para-17-12-ldo-orcamento-2027-e-36-vetos':
    'Congresso remarca LDO e vetos para 17/12',
  'escala-5x2-stf-3-a-0-acordo-coletivo-ate-15-12':
    'Escala 5x2: STF soma 3 a 0 e sem acordo vale 8h24',
  'passaporte-pelo-gov-br-como-pedir-e-quanto-custa':
    'Passaporte pelo Gov.br: taxa e passo a passo',
  'dolar-fecha-a-r-5-77-e-ibovespa-cai-a-163-mil-em-14-12':
    'Dólar a R$ 5,77 e Ibovespa a 163 mil em 14/12',
  'dolar-ibovespa-15-12-bolsa-menor-nivel-desde-janeiro':
    'Ibovespa a 162 mil em 15/12, menor nível do ano',
  'inss-espera-21-dias-concessoes-sobem-48-por-cento':
    'INSS: espera de 21 dias e concessões +48%',
  'caixa-nao-vai-comprar-o-brb-o-que-muda-para-clientes':
    'Caixa não vai comprar o BRB: o que muda',
  'pix-comprovante-marco-2027-bancos-sem-propaganda-med-80-dias':
    'Pix muda em 1º/03/2027: comprovante sem anúncio',
  'balanca-comercial-2a-semana-dezembro-2026-superavit-us-1-459-bi':
    'Balança: superávit de US$ 1,459 bi na 2ª semana',
  'anvisa-proibe-botox-letybo-falsificado-lotes-14-12':
    'Anvisa proíbe botox falso: veja os lotes',
  'calendario-inss-2027-janeiro-paga-de-25-01-a-05-02':
    'Calendário INSS 2027: janeiro paga de 25/01 a 05/02',
  'inss-atrasados-correcao-0-41-dezembro-2026':
    'INSS: atrasados têm correção de 0,41% em dezembro',
  'contas-de-politicos-senado-vota-15-12-texto-sem-prisao':
    'Conta para políticos: texto sem prisão',
  'desenrola-3-0-votacao-da-mp-1393-remarcada-para-15-12':
    'Desenrola 3.0: votação da MP em 15/12',
  'mais-medicos-abre-inscricoes-ate-26-12-cerca-de-700-vagas-em-588-municipios':
    'Mais Médicos: inscrições até 26/12',
  'stf-homologa-acordo-cbs-e-ibs-comecam-em-1-de-marco-de-2027':
    'CBS e IBS só em 1º/03/2027, diz acordo no STF',
  'stf-referendo-mantem-cbs-e-ibs-em-janeiro-de-2027-placar-de-7-a-3':
    'STF mantém CBS e IBS em 2027 por 7 a 3',
  'durigan-preve-deficit-primario-de-r-50-a-60-bi-em-2026-por-subvencoes-a-combustiveis':
    'Déficit de 2026 deve ficar em R$ 50 a 60 bi',
  'prisma-fiscal-dezembro-2026-deficit-2027-cai-a-34-7-bi':
    'Prisma Fiscal: déficit de 2027 a R$ 34,7 bi',
  'rs-aviso-temporais-cheias-ate-16-12-rio-uruguai-inmet-300-mm':
    'RS: aviso de cheias vale até 16/12',
  'stf-6-a-1-contra-delegados-e-militares-em-gabinetes-de-ministros':
    'STF tem 6 a 1 contra delegados em gabinetes',
  'temporal-inmet-alerta-laranja-15-12-872-cidades-pr-sc-sp-ms':
    'Temporal 15/12: 872 cidades em alerta laranja',
  'ipva-2027-rio-grande-do-sul-desconto-ate-26-21':
    'IPVA 2027 no RS: desconto de até 26,21%',
  'focus-21-dezembro-ipca-2027-sobe-a-5-38-selic-2027-cai-a-12-75-e-pib-a-0-60':
    'Focus 21/12: IPCA de 2027 sobe a 5,38%',
  'ipca-15-de-dezembro-sai-em-23-12-inflacao-em-12-meses-esta-em-4-64':
    'IPCA-15 de dezembro sai em 23/12: o que esperar',
  'focus-14-dezembro-ipca-2026-sobe-a-5-20-pela-quarta-semana':
    'Focus 14/12: IPCA de 2026 sobe a 5,20%',
  'moraes-acompanha-dino-escala-5x2-placar-2-a-0-no-stf':
    'Escala 5x2: Moraes segue Dino e STF tem 2 a 0',
  'lula-no-g20-em-miami-agenda-14-e-15-12-xi-mexico-canada':
    'Lula no G20 em Miami: agenda de 14 e 15/12',
  'tarifa-social-prazo-do-cadastro-vai-a-30-4-2027':
    'Tarifa Social: novo prazo vai até 30/4/2027',
  'energia-solar-encargo-ecr-2027-quem-paga-aneel':
    'Energia solar: novo encargo em 2027 e quem paga',
  'china-habilita-7-frigorificos-brasileiros-carne-dezembro-2026':
    'China libera mais 7 frigoríficos do Brasil',
  'itr-2027-calamidade-publica-lei-15574-area-considerada-utilizada':
    'ITR e calamidade: o que muda com a Lei 15.574',
  'ipva-2027-mato-grosso-do-sul-15-por-cento-ate-28-12':
    'IPVA 2027 MS: 15% de desconto até 28/12',
  'pe-de-meia-licenciaturas-2026-pre-inscricao-ate-18-12':
    'Pé-de-Meia Licenciaturas: inscrição até 18/12',
  'congresso-mp-das-bets-e-supersalarios-semana-de-14-12':
    'MP das bets e supersalários na semana de 14/12',
  'empregada-domestica-dae-de-novembro-vence-18-12-com-13o':
    'Doméstica: DAE e 13º vencem em 18/12',
  'ceia-de-natal-2026-cesta-sobe-7-27-cebola-batata-bacalhau':
    'Ceia de Natal 7,27% mais cara: o que trocar',
  'pgbl-ate-31-12-abate-ate-12-por-cento-no-ir-2027':
    'PGBL no IR 2027: aporte até 31/12 abate 12%',
  'brinquedos-no-natal-2026-selo-do-inmetro-e-troca':
    'Brinquedo no Natal: selo Inmetro e devolução',
  'inss-autonomo-competencia-novembro-vence-15-12-quanto-pagar':
    'INSS autônomo vence 15/12: valores e códigos',
  'lula-anuncia-ministros-depois-do-g20-em-miami-14-e-15-12':
    'Lula deixa ministros para depois do G20',
  'bolsa-e-tesouro-direto-no-fim-de-ano-2026-sem-pregao-24-e-31-12':
    'Bolsa e Tesouro no fim do ano: prazos para resgatar',
  'temporal-rs-alerta-vermelho-ate-9h-de-14-12-cinco-regioes':
    'Temporal no RS: alerta vermelho até 9h de 14/12',
  'cep-digital-portaria-preve-novo-sistema-dos-correios':
    'CEP Digital: o que muda no seu endereço',
  'temporal-inmet-aviso-amarelo-2999-cidades-11-estados-ate-15-12':
    'Temporal: aviso amarelo em 11 estados até 15/12',
  '13o-segunda-parcela-ate-18-12-redutor-ir-salario-de-5-mil-a-7350':
    '13º até 18/12: redutor do IR acima de R$ 5 mil',
  'orcamento-2027-pedido-de-r-26-7-bilhoes-bolsa-familia-e-pix-mei':
    'Orçamento 2027: governo pede R$ 26,7 bi a mais',
  'baterias-na-conta-de-luz-pl-3716-quem-paga-o-custo':
    'Baterias: projeto pode levar custo à conta de luz',
  'golpes-de-natal-2026-compras-online-como-evitar-fraude':
    'Golpes de Natal: como evitar fraude nas compras',
  'escala-5x2-governo-pede-ao-stf-que-rejeite-acao-da-cni':
    'Escala 5x2: governo pede ao STF para manter regra',
  'temporais-sp-ate-13-12-e-alerta-laranja-no-sul-em-14-12':
    'Temporais: alerta em SP e no Sul até 14/12',
  'pix-chave-marcada-por-fraude-revisao-em-7-dias-aviso-2027':
    'Chave Pix marcada: banco tem 7 dias para rever',
  'stf-sumula-pautas-bomba-3-votos-dino-amplia-regra':
    'STF: pautas-bomba têm 3 votos por súmula',
  'conta-de-luz-por-horario-aneel-aprova-regra-para-2028':
    'Luz por horário: Aneel aprova regra para 2028',
  'aposentadoria-2027-pontos-e-idade-minima-o-que-muda':
    'Aposentadoria 2027: novos pontos e idade mínima',
  'escala-5x2-pgr-pede-ao-stf-adiar-inicio-de-16-12':
    'Escala 5x2: PGR pede ao STF adiar início de 16/12',
  'transacao-receita-ate-30-12-desconto-de-ate-50-em-dividas':
    'Dívida na Receita: desconto até 30/12',
  'ata-do-copom-15-12-e-relatorio-do-bc-17-12-o-que-observar':
    'Ata do Copom em 15/12: o que observar',
  'onibus-no-fim-de-ano-2026-atraso-reembolso-bagagem-e-gratuidade':
    'Ônibus atrasou? Veja quando há reembolso',
  'ldo-2027-congresso-vota-em-15-12-junto-com-34-vetos':
    'LDO 2027 e vetos: sessão passa para 17/12',
  'cesta-basica-novembro-2026-sobe-nas-27-capitais-sp-r-1-018':
    'Cesta básica sobe nas 27 capitais em novembro',
  'emenda-143-promulgada-ajuste-fiscal-o-que-ja-vale':
    'Emenda 143 promulgada: o que muda',
  'gasolina-r-6-46-diesel-r-7-11-gas-r-115-62-anp-2a-semana-dezembro':
    'Gasolina a R$ 6,46 e gás a R$ 115,62, diz ANP',
  'gasolina-r-6-45-diesel-r-7-05-gas-r-116-06-anp-3a-semana-dezembro':
    'Gasolina a R$ 6,45 e gás a R$ 116,06, diz ANP',
  'escala-5x2-portaria-2184-horista-e-pecista-mantem-salario':
    'Escala 5x2: horista não pode ganhar menos',
  'camara-aprova-pec-26-em-2-turno-o-que-muda':
    'PEC do ajuste passa em 2º turno: o que muda',
  'covid-19-alerta-em-4-estados-quem-deve-tomar-a-vacina':
    'Covid-19 em alerta: quem deve tomar a vacina',
  'anvisa-proibe-lote-de-coxinha-tutti-quitute-e-suplementos-tomix':
    'Anvisa proíbe lote de coxinha e suplementos Tomix',
  'stf-julga-escala-5x2-no-plenario-virtual-em-14-e-15-12':
    'STF julga escala 5x2 em 14 e 15/12',
  'onda-de-calor-alerta-vermelho-ate-14-12-em-5-estados':
    'Onda de calor: alerta vermelho vai até 14/12',
  'salario-minimo-2027-inpc-de-4-89-leva-conta-a-r-1-743':
    'Salário mínimo 2027: INPC leva conta a R$ 1.743',
  'ipca-de-novembro-sobe-0-36-inflacao-em-12-meses-vai-a-4-82':
    'IPCA sobe 0,36% e inflação vai a 4,82% em 12 meses',
  'gas-do-povo-4-6-milhoes-de-vales-131-mil-familias-novas':
    'Gás do Povo: 4,6 milhões de vales liberados',
  'camara-aprova-pec-26-em-1-turno-por-356-a-116':
    'PEC do ajuste passa na Câmara em 1º turno',
  'lci-lca-ir-5-aprovado-vai-a-sancao-isencao-ate-31-12':
    'LCI e LCA com IR de 5%: isenção vai até 31/12',
  'mpox-25-mil-doses-chegam-ao-sus-2604-casos':
    'Mpox: 25 mil doses de vacina chegam ao SUS',
  'supersalarios-lula-anuncia-projeto-teto-r-46-366':
    'Supersalários: Lula anuncia projeto sobre o teto',
  'desenrola-3-0-votacao-da-mp-1393-adiada-para-14-12':
    'Desenrola 3.0: votação da MP fica para 14/12',
  'cpnu-1-409-nomeados-posse-em-ate-30-dias':
    'CPNU 1: 409 nomeados e prazo de posse',
  'titulos-do-brasil-na-china-4-5-bilhoes-de-yuans-juro-2-6':
    'Brasil capta 4,5 bi de yuans na China',
  'inss-pericia-em-casa-ou-no-hospital-portaria-1678':
    'Perícia do INSS em casa ou no hospital',
  'leite-e-iogurte-nome-so-para-lacteos-pl-1030-comissao-do-senado':
    'Bebida vegetal sem nome de leite: o que muda',
  'inss-alerta-golpes-prova-de-vida-sem-ligacao-nem-link':
    'Golpe da prova de vida: o alerta do INSS',
  'dolar-fecha-a-r-5-78-e-ibovespa-cai-1-51-em-10-12':
    'Dólar sobe a R$ 5,78 e Bolsa cai 1,51% em 10/12',
  'senado-aprova-big-techs-lci-lca-pl-6155-volta-a-camara':
    'Senado aprova taxa de big techs e IR em LCI e LCA',
  'pl-2896-2022-senado-retoma-em-16-12-quarentena-de-agencias-reguladoras':
    'Senado retoma quarentena de agências em 16/12',
  'lula-e-alckmin-diplomados-no-tse-posse-em-5-de-janeiro':
    'Lula e Alckmin são diplomados; posse em 5/1',
  'bolsa-familia-dezembro-19-02-milhoes-de-familias-media-r-782-99':
    'Bolsa Família: média de R$ 782,99 em dezembro',
  'turismo-2025-brasileiros-gastaram-r-25-8-bilhoes-ibge':
    'Turismo 2025: recorde de R$ 25,8 bi em viagens',
  'cancelar-assinatura-camara-aprova-pl-4734-vai-ao-senado':
    'Cancelar assinatura na hora: o que a Câmara votou',
  'ipva-2027-parana-desconto-de-6-e-parcelas-de-janeiro-a-maio':
    'IPVA 2027 no Paraná: datas e desconto de 6%',
  'senado-aprova-pec-26-por-68-a-7-ajuste-fiscal-vai-a-camara':
    'PEC do ajuste fiscal passa no Senado por 68 a 7',
  'ministerio-da-saude-759-vagas-temporarias-inscricao-ate-14-12':
    'Saúde: 759 vagas, inscrição até 14/12',
  'bolsa-familia-trabalho-temporario-fim-de-ano-regra-de-protecao':
    'Bolsa Família e emprego temporário: regras',
  'stf-aposentadoria-pessoa-com-deficiencia-calculo-tema-1497':
    'STF julgará cálculo da aposentadoria PcD',
  'decreto-13210-fim-dos-lixoes-catadores-r-274-8-milhoes':
    'Fim dos lixões: decreto e R$ 274,8 mi a catadores',
  'ata-copom-15-12-inflacao-5-1-em-2027-e-juros-altos-por-mais-tempo':
    'Ata do Copom: inflação de 5,1% e juros altos',
  'tesouro-direto-10-12-prefixado-paga-14-53-apos-copom':
    'Tesouro Direto paga até 14,53% após Copom',
  'ldo-2027-comissao-aprova-meta-de-superavit-de-r-73-2-bilhoes':
    'LDO 2027: meta de superávit de R$ 73,2 bilhões',
  'servicos-outubro-2026-queda-de-0-3-ibge-bets-e-menos-dias-uteis':
    'Serviços caem 0,3% em outubro, diz IBGE',
  'chuvas-sp-emergencia-em-10-cidades-auxilio-de-r-1-000-por-familia':
    'Chuvas em SP: 10 cidades em emergência',
  'pec-26-ajuste-fiscal-senado-vota-10-12-emendas-corte-10':
    'PEC fiscal: Senado vota cortes em 10/12',
  'sisu-2027-inscricoes-de-19-a-23-de-janeiro-notas-do-enem-2024-2025-ou-2026':
    'Sisu 2027: inscrições de 19 a 23 de janeiro',
  'gasolina-sem-tributos-prorrogada-ate-31-12-decreto-13200':
    'Gasolina sem tributos federais até 31/12',
  'streaming-aprovado-no-senado-condecine-ate-3-cota-10-vai-a-sancao':
    'Streaming: Senado aprova taxa de até 3%',
  'endividamento-81-8-das-familias-novembro-inadimplencia-cai-29-2':
    'Endividamento sobe a 81,8% das famílias',
  'abono-salarial-2027-calendario-pis-pasep-15-de-fevereiro-a-16-de-agosto':
    'Abono PIS/Pasep 2027: veja o calendário',
  'camara-aprova-pacote-fiscal-ir-5-lci-lca-big-techs-vai-ao-senado':
    'Câmara aprova IR de 5% em LCI e LCA',
  'bpc-renda-do-cuidador-familiar-pode-ficar-fora-do-calculo':
    'BPC: renda do cuidador pode sair do cálculo',
  'voos-menores-de-16-anos-assento-ao-lado-sem-taxa-pl-624':
    'Criança no avião: assento ao lado sem taxa',
  'senado-aprova-cbs-10-5-em-2027-plenario':
    'CBS em 2027: Senado aprova teto de 10,5%',
  'pacote-fiscal-relator-ir-5-lci-lca-retira-taxacao-do-agro':
    'IR de 5% em LCI e LCA: o que muda no pacote',
  'prova-nacional-docente-resultado-15-12-como-ver-a-nota':
    'PND 2026: resultado sai em 15/12, veja a nota',
  'mec-13-522-vagas-professor-tecnico-universidades-federais':
    'Federais ganham 13,5 mil vagas: o que muda',
  'copom-mantem-selic-em-13-75-em-9-12-quanto-rende-r-10-mil':
    'Selic fica em 13,75%: quanto rendem R$ 10 mil',
  'dolar-fecha-a-r-5-68-em-9-12-apos-fed-subir-juros-para-4-a-4-25':
    'Dólar a R$ 5,68 após Fed subir juros nos EUA',
  'cantinas-escolares-senado-aprova-proibicao-de-ultraprocessados-pl-4501':
    'Ultraprocessados nas cantinas: Senado aprova veto',
  'aposentadoria-professor-secretaria-de-educacao-pl-2709-senado':
    'Aposentadoria do professor: tempo em secretaria',
  'cbs-cae-aprova-aliquota-de-10-5-para-2027':
    'CBS de 10,5% em 2027: Senado aprova na comissão',
  'mp-1398-defesa-civil-senado-aprova-credito-de-r-300-milhoes':
    'MP da defesa civil: R$ 300 mi aprovados no Senado',
  'senado-aprova-9-emprestimos-externos-us-585-milhoes-ao-amazonas-e-us-500-milhoes-a-caixa':
    'Senado aprova 9 empréstimos externos',
  'prontuario-do-sus-camara-aprova-lei-da-rede-nacional-de-dados-em-saude':
    'Dados de saúde: Câmara aprova direitos do SUS',
  'pacote-fiscal-pl-6155-camara-aprova-urgencia-bancos-big-techs':
    'Pacote fiscal: urgência para taxar bancos',
  'motoristas-profissionais-padrao-do-fabricante-pl-1134-vai-a-sancao':
    'Motoristas profissionais: texto vai à sanção',
  'vetado-sindrome-de-tourette-deficiencia-lula-veto-pl-4767':
    'Tourette: veto ao reconhecimento como deficiência',
  'dolar-sobe-a-r-5-72-em-8-12-vespera-do-copom-e-do-fed':
    'Dólar sobe a R$ 5,72 na véspera do Copom',
  'capacitacao-em-ti-cae-aprova-ate-5-do-ir-para-empresa-que-treina-jovens':
    'Curso de TI para jovens: CAE aprova dedução no IR',
  'temporais-no-sul-de-9-a-13-12-inmet-granizo-ventania-rs-sc-pr':
    'Temporais no Sul até 13/12: veja dia a dia',
  'hoteis-e-pousadas-decreto-13197-precos-taxas-e-horarios-visiveis':
    'Hotéis: decreto exige preços e taxas visíveis',
  'dinheiro-esquecido-r-6-3-bilhoes-em-bancos-dezembro-2026':
    'Dinheiro esquecido: R$ 6,3 bi para resgatar',
  'cnh-vencida-prorrogacao-termina-9-12-30-dias-para-renovar':
    'CNH vencida: prazo extra acaba em 9/12',
  'cbs-cae-adia-relatorio-da-aliquota-para-9-12':
    'CBS: Senado adia relatório da alíquota para 9/12',
  'panda-bonds-tesouro-oferta-titulos-na-china-ate-r-4-25-bilhoes':
    'Panda bonds: Brasil faz 1ª oferta de título na China',
  'ipc-s-dezembro-0-66-alimentos-sobem-2-25-tomate-e-luz-puxam':
    'Inflação IPC-S sobe 0,66% no início de dezembro',
  'concurso-receita-federal-contrato-com-a-fgv-assinado-edital-e-a-proxima-etapa':
    'Concurso da Receita: contrato com a FGV publicado',
  'pix-contestacoes-por-golpe-dobram-em-2026-31-7-milhoes-como-pedir':
    'Golpe no Pix: contestações dobram; veja como pedir',
  'varejo-outubro-2026-vendas-sobem-0-1-so-supermercados-crescem':
    'Varejo sobe 0,1% em outubro, aponta o IBGE',
  'lei-15577-dividas-rurais-sancionada-com-3-vetos-juros-de-5-a-12':
    'Dívidas rurais: lei sancionada com juros de 5% a 12%',
  'superquarta-9-12-fed-deve-subir-juros-e-copom-manter-selic-em-13-75':
    'Superquarta 9/12: Fed, Copom e a Selic em 13,75%',
  'enem-2026-reaplicacao-cartao-de-confirmacao-liberado-provas-15-e-16-12':
    'Enem: saiu o local de prova da reaplicação',
  'desenrola-3-0-comissao-vota-mp-1393-em-8-12-dividas-de-ate-r-10-mil':
    'Desenrola 3.0: comissão vota a MP em 8/12',
  'anvisa-recolhe-lotes-de-amoxicilina-hytamicina-e-dobutamina':
    'Anvisa recolhe lotes de amoxicilina e injetáveis',
  'lei-dos-postes-15570-publicada-teto-no-aluguel-e-prazo-para-regularizar-fios':
    'Lei dos Postes: o que muda para os fios na rua',
  'iof-em-lci-e-lca-quem-paga-o-que-muda-e-quando-comeca':
    'IOF em LCI e LCA: quem paga e o que muda',
  'concurso-transpetro-gabarito-liberado-recurso-ate-8-12':
    'Concurso Transpetro: recurso do gabarito até 8/12',
  'dolar-fecha-a-r-5-69-em-7-12-apos-pacote-fiscal-bolsa-perde-os-170-mil':
    'Dólar hoje: R$ 5,69 após o pacote fiscal (7/12)',
  'pec-fiscal-governo-detalha-teto-de-1-8-corte-de-30-em-emendas-inss-e-bpc':
    'PEC fiscal: teto de 1,8% e corte nas emendas',
  'ventania-em-sp-imoveis-sem-luz-como-pedir-ressarcimento':
    'Falta de luz em SP: como pedir ressarcimento',
  'contas-bancarias-de-politicos-senado-vota-em-8-12-pl-2720':
    'Senado: conta e crédito a políticos em 8/12',
  'feirao-limpa-nome-prorrogado-ate-18-12-nas-agencias-dos-correios':
    'Feirão Limpa Nome vai até 18/12 nos Correios',
  'streaming-senado-vota-em-9-12-condecine-de-0-1-a-4-e-cotas-de-conteudo-brasileiro':
    'Streaming no Senado: pauta de 9/12',
  'maioridade-penal-comissao-vota-em-8-12-parecer-de-16-anos-pode-ir-ao-plenario':
    'Maioridade penal: votação em 8/12',
  'maioridade-penal-comissao-aprova-pec-por-22-a-7-plenario-precisa-de-308-votos':
    'Maioridade penal: comissão aprova por 22 a 7',
  'ans-consulta-publica-ate-18-12-quem-pode-opinar':
    'ANS: consulta pública vai até 18/12',
  'mais-medicos-especialistas-superam-meta-2-036-medicos-atuam-em-425-municipios':
    'Mais Médicos Especialistas: 2.036 em atuação',
  'fumaca-no-amazonas-estado-responde-ao-stf-36-municipios-em-emergencia':
    'Fumaça no Amazonas: estado responde ao STF',
  'temporais-6-e-7-de-dezembro-alerta-laranja-do-inmet-em-6-estados':
    'Temporais em 6/12: alerta laranja em 6 estados',
  'stf-julga-de-11-a-18-12-sumula-contra-pautas-bomba-no-congresso':
    'STF julga súmula contra pautas-bomba em 11/12',
  'ipva-2027-minas-gerais-3-por-cento-vencimentos-a-partir-de-15-2':
    'IPVA 2027 em MG: 3% à vista e datas desde 15/02',
  'ipva-2027-sp-desconto-de-3-de-11-a-22-1-e-parcelamento-em-ate-5-vezes':
    'IPVA 2027 em SP: 3% de desconto de 11 a 22/01',
  'feirao-limpa-nome-ultimo-dia-6-12-o-que-conferir-antes-de-fechar-acordo':
    'Feirão Limpa Nome acaba em 6/12: o que conferir',
  'salario-minimo-2027-pode-ir-a-r-1744-com-revisao-do-pib-de-2025':
    'Salário mínimo 2027 pode ir a R$ 1.744',
  'pec-de-ajuste-fiscal-lula-da-aval-e-texto-deve-ir-ao-senado-em-7-12':
    'PEC de ajuste fiscal deve ir ao Senado em 7/12',
  'gas-do-povo-dezembro-ultimo-lote-do-ano-sai-em-10-12':
    'Gás do Povo: último lote de 2026 sai em 10/12',
  'petrobras-dividendo-extra-data-com-segunda-7-12-pagamento-23-12':
    'Petrobras: corte do dividendo extra é em 7/12',
  'mpox-segunda-morte-em-2026-brasil-tem-2205-casos-sintomas-e-vacina':
    'Mpox: 2ª morte no ano e 2.205 casos no Brasil',
  'itaipu-anexo-c-brasil-e-paraguai-priorizam-acordo-sobre-tarifa-de-energia':
    'Itaipu: acordo sobre tarifa vira prioridade',
  'celular-em-area-sem-sinal-roaming-obrigatorio-anatel-prazos-90-150-210-dias':
    'Celular sem sinal: roaming novo e prazos',
  'concurso-receita-federal-146-vagas-edital-previsto-para-dezembro-salario-ate-r-24-mil':
    'Concurso Receita Federal: 146 vagas, edital perto',
  'mercosul-lula-anuncia-que-brasil-vai-negociar-acordos-comerciais-sozinho':
    'Mercosul: Brasil vai negociar acordos sozinho',
  'lei-da-dosimetria-nunes-marques-vota-e-stf-chega-a-5-a-0-falta-1-voto':
    'Dosimetria no STF: 5 a 0, falta 1 voto',
  'anvisa-proibe-body-splash-enaldinho-irregular-e-serum-intimo-clareador':
    'Anvisa proíbe body splash irregular e sérum íntimo',
  'simples-nacional-2027-receitas-anteriores-a-opcao-pgdas-d-ate-20-12':
    'Simples 2027: confira receitas no PGDAS-D até 20/12',
  'reforma-tributaria-ato-9-programa-de-conformidade-boa-fe-2027':
    'Reforma tributária: boa-fé afasta multa em 2027',
  'ibge-idosos-trabalhando-batem-recorde-24-8-em-2025':
    'Idosos trabalhando: recorde de 24,8% no IBGE',
  'lei-da-dosimetria-moraes-reduz-pena-de-mais-47-condenados-e-total-chega-a-383-beneficiados':
    'Dosimetria: Moraes reduz mais 47 penas, total é 383',
  'lei-da-dosimetria-dino-vota-e-stf-forma-maioria-6-a-0-faltam-4-votos':
    'Dosimetria no STF: 6 a 0 e maioria formada',
  'copom-8-e-9-de-dezembro-selic-13-75-e-ipca-de-novembro-em-11-12':
    'Copom em 9/12 e IPCA em 11/12: o que esperar',
  'tse-aprova-contas-de-lula-e-alckmin-diplomacao-ate-18-12-posse-5-de-janeiro':
    'TSE aprova contas de Lula; diplomação até 18/12',
  'chuva-em-sao-paulo-5-e-6-de-dezembro-defesa-civil-regioes-em-atencao-40199':
    'Chuva em SP em 5 e 6/12: regiões em alerta',
  'cibercrime-custa-ate-r-57-8-bilhoes-ao-pib-golpe-leva-r-1-287-por-vitima':
    'Golpes digitais custam até R$ 57,8 bi ao PIB',
  'queimadas-no-norte-governo-envia-2-038-brigadistas-e-aeronaves':
    'Queimadas no Norte: reforço com 2.038 brigadistas',
  'gasolina-r-6-47-na-1a-semana-de-dezembro-anp-desoneracao-vence-9-12':
    'Gasolina a R$ 6,47; tributos zerados até 9/12',
  'inss-mutirao-5-e-6-de-dezembro-8-547-vagas-pericia-e-avaliacao-social':
    'INSS: mutirão em 5 e 6/12 tem 8.547 vagas',
  'stf-segundo-turno-no-rio-zanin-e-moraes-votam-contra-pedido-do-psd':
    '2º turno no Rio: STF tem 2 a 0 contra ação do PSD',
  'lei-da-dosimetria-placar-4-a-0-gilmar-e-zanin-votam-para-validar':
    'Lei da Dosimetria: placar no STF vai a 4 a 0',
  'dolar-fecha-a-r-5-708-em-4-12-e-sobe-3-5-na-semana-ibovespa-fica-estavel':
    'Dólar fecha a R$ 5,708 e sobe 3,5% na semana',
  'enamed-2026-resultado-individual-4-12-nota-minima-60':
    'Enamed 2026: resultado sai e nota mínima é 60',
  'lei-da-dosimetria-moraes-e-toffoli-votam-para-validar':
    'Lei da Dosimetria: Moraes e Toffoli votam no STF',
  'balanca-comercial-novembro-2026-superavit-us-7-66-bilhoes':
    'Balança comercial: superávit de US$ 7,66 bi',
  'sabesp-reajuste-6-2-em-1-1-2027-conta-de-agua-r-80-05':
    'Sabesp: conta de água sobe 6,2% em janeiro de 2027',
  'lei-da-dosimetria-stf-comeca-julgamento-de-4-acoes-vai-ate-15-12':
    'Lei da Dosimetria: STF julga 4 ações até 15/12',
  'payroll-eua-novembro-2026-menos-6-mil-vagas-dolar-r-5-68':
    'EUA perdem 6 mil vagas: o que muda no dólar',
  'ocde-preve-pib-do-brasil-em-1-6-em-2027-e-selic-a-12':
    'OCDE: PIB do Brasil em 1,6% e Selic a 12% em 2027',
  'bc-liquida-duas-empresas-do-bmp-e-a-conta-pronta-sem-cobertura-do-fgc':
    'BC liquida empresas do BMP e a Conta Pronta',
  'bancos-em-dezembro-2026-8-12-24-12-e-31-12-ultimo-atendimento-30-12':
    'Bancos em dezembro: o que muda em 8, 24 e 31/12',
  'stf-escala-5x2-dino-da-5-dias-para-governo-explicar-decreto':
    'Escala 5x2: Dino cobra explicações do governo',
  'justificativa-eleitoral-prazo-do-1o-turno-acabou-2o-turno-vai-ate-8-de-janeiro':
    'Justificativa eleitoral: 2º turno vai até 8/1',
  'vacina-hpv-sem-limite-de-idade-para-quem-vive-com-hiv-ou-usa-prep':
    'Vacina contra HPV: sem limite de idade com HIV',
  'planalto-descarta-cortes-no-bpc-e-previdencia-pacote-fiscal-ate-7-12':
    'Planalto descarta cortes no BPC e na Previdência',
  'aereas-linha-de-credito-r-3-bilhoes-querosene-mp-leasing-3-por-cento':
    'Aéreas terão crédito de até R$ 3 bilhões',
  'ministerio-da-seguranca-publica-criado-por-mp-pf-prf-abin-o-que-muda':
    'Ministério da Segurança Pública: o que muda',
  'adicional-de-fronteira-lei-15563-sancionada-com-veto-ao-reajuste-de-r-191':
    'Adicional de fronteira: reajuste a R$ 191 é vetado',
  'big-techs-camara-aprova-pl-4675-cade-placar-311-a-160':
    'Câmara aprova projeto das big techs por 311 a 160',
  'dolar-fecha-a-r-5-68-em-3-12-quarta-alta-seguida-e-ibovespa-recua':
    'Dólar fecha perto de R$ 5,68 em 3/12; Bolsa cai',
  'contrata-brasil-supera-r-100-milhoes-mei-ate-r-13-098-por-contrato':
    'Contrata+Brasil: MEI vende até R$ 13 mil ao governo',
  'indicacao-ao-stf-fica-para-2027-vaga-de-barroso-segue-aberta':
    'Indicação ao STF fica para 2027: o que muda',
  'cpnu-1-sexta-convocacao-lista-de-espera-1388-vagas-18-orgaos':
    'CPNU 1: 1.388 chamados da lista de espera',
  'reforma-tributaria-decreto-13194-ajustes-cbs-ibs-cooperativas-ate-15-12':
    'Reforma tributária: o que o decreto 13.194 ajusta',
  'compras-internacionais-natal-2026-imposto-ate-us-50-icms-ia-da-receita':
    'Compra do exterior no Natal: quanto de imposto',
  'mutirao-cancer-de-pele-5-de-dezembro-atendimento-gratuito-9h-as-15h':
    'Mutirão do câncer de pele grátis em 5/12',
  'bolsa-familia-dezembro-2026-todos-recebem-em-10-de-dezembro':
    'Bolsa Família: todos recebem em 10 de dezembro',
  'abandono-afetivo-camara-aprova-pl-4909-fim-do-vinculo-de-filiacao':
    'Abandono afetivo: Câmara aprova fim de vínculo',
  'inss-ministro-descarta-subir-idade-minima-analise-leva-23-dias-regras-2027':
    'INSS: sem nova idade mínima e análise em 23 dias',
  'pec-da-seguranca-vira-emenda-142-o-que-muda-com-a-promulgacao':
    'PEC da Segurança vira Emenda 142: o que muda',
  'amazonia-pior-novembro-queimadas-em-22-anos-areas-embargadas':
    'Amazônia tem pior novembro de queimadas em 22 anos',
  'producao-industrial-outubro-2026-cai-0-2-e-perde-4-5-desde-maio':
    'Produção industrial cai 0,2% em outubro',
  'novo-app-caixa-saldos-esquecidos-fgts-abono-como-consultar':
    'Novo App Caixa: como ver saldos parados no CPF',
  'bc-vende-us-2-bilhoes-em-leiloes-de-linha-em-2-12-dolares-voltam-em-2027':
    'BC vende US$ 2 bilhões em leilões de linha',
  'pec-1-2025-senado-aprova-fundo-do-df-na-constituicao-e-texto-vai-a-camara':
    'PEC do Fundo do DF passa no Senado e vai à Câmara',
  'saque-aniversario-fgts-2027-calendario-completo-por-mes-e-quanto-sai':
    'Saque-aniversário FGTS 2027: calendário e valores',
  'maioridade-penal-relator-propoe-16-anos-para-qualquer-crime-e-votacao-e-adiada':
    'Maioridade penal: parecer propõe 16 anos',
  'estatuto-do-aprendiz-senado-aprova-pl-6461-com-mudanca-e-texto-volta-a-camara':
    'Estatuto do Aprendiz: Senado aprova e texto volta',
  'ultraprocessados-nas-escolas-comissao-do-senado-aprova-proibicao-em-1o-turno':
    'Ultraprocessados nas escolas: o que pode mudar',
  'ipc-fipe-novembro-2026-sobe-0-50-em-sao-paulo-e-12-meses-vao-a-3-90':
    'IPC-Fipe de novembro: 0,50% e 3,90% em 12 meses',
  'pec-da-seguranca-sera-promulgada-em-3-12-as-10h-o-que-entra-na-constituicao':
    'PEC da Segurança será promulgada em 3/12, às 10h',
  'comef-ata-renda-comprometida-com-dividas-recorde-21-anos-bc-pede-cautela-no-credito':
    'Renda comprometida com dívidas bate recorde, diz BC',
  'inss-afastamento-protetivo-5-mil-pedidos-2-12-quem-tem-direito-e-como-pedir':
    'Afastamento protetivo: 5 mil pedidos ao INSS',
  'pib-cai-0-4-no-3o-trimestre-de-2026-primeira-queda-desde-2021':
    'PIB cai 0,4% no 3º tri, 1ª queda desde 2021',
  'meu-sus-digital-qr-code-ips-brasil-historico-de-saude-em-ate-15-dias':
    'Meu SUS Digital terá QR Code de histórico',
  'ibovespa-fecha-1-12-com-queda-de-2-08-a-174-6-mil-pontos-e-dolar-sobe-a-r-5-58':
    'Ibovespa cai 2,08% em 1/12; dólar fecha a R$ 5,58',
  'ibovespa-fecha-2-12-com-queda-de-1-15-a-172-6-mil-pontos-apos-pib-e-dolar-fica-em-r-5-59':
    'Ibovespa cai 1,15% em 2/12; dólar fecha a R$ 5,59',
  'senado-pauta-2-12-quarentena-estatais-estatuto-do-aprendiz-pec-do-fundo-do-df-e-tres-mps':
    'Senado pode votar em 2/12 a quarentena de estatais',
  'ibovespa-fecha-novembro-a-178-3-mil-pontos-com-alta-de-6-21-no-mes-e-dolar-sobe-1-a-r-5-57-em-30-11':
    'Ibovespa sobe 6,21% em novembro; dólar a R$ 5,57',
  'lula-convida-alckmin-para-comandar-o-ministerio-da-seguranca-publica-a-partir-de-5-de-janeiro':
    'Alckmin será ministro da Segurança Pública em 2027',
  'caged-outubro-2026-saldo-de-3-271-vagas-acumulado-de-1-26-milhao-e-salario-de-admissao-de-r-2-420':
    'Caged de outubro: 3.271 vagas e 1,26 mi no ano',
  'caged-novembro-2026-perde-12-7-mil-vagas-primeiro-saldo-negativo-do-ano':
    'Caged de novembro: saldo negativo de 12.751 vagas',
  'distribuidoras-renegociam-dividas-de-luz-com-desconto-ate-31-12-13o-e-parcelamento':
    'Dívida de luz: desconto de até 98% até 31/12',
  'inmet-aviso-vermelho-tempestade-sul-rs-sc-pr-1-12-como-receber-alerta-da-defesa-civil':
    'Aviso vermelho de tempestade no Sul: o que fazer',
  'firjan-el-nino-pode-reduzir-pib-em-1-1-r-143-bi-e-694-mil-empregos-com-carteira-em-risco':
    'El Niño pode cortar até 1,1% do PIB, diz Firjan',
  'inmet-alerta-chuva-29-e-30-de-novembro-11-estados-50-a-100-mm-mg-e-rj':
    'Inmet alerta chuva em 11 estados em 29 e 30/11',
  'contas-do-governo-superavit-de-r-52-3-bi-em-outubro-acima-da-projecao-de-r-43-4-bi':
    'Contas do governo: superávit de R$ 52,3 bi',
  'dia-d-contra-dengue-28-11-dez-estados-e-df-e-saude-envia-mensagens-a-30-milhoes':
    'Dia D contra a dengue: 10 estados e DF em 28/11',
  'covid-19-saude-envia-mensagens-por-whatsapp-e-gov-br-e-soma-2-1-milhoes-de-doses-extras':
    'Covid-19: Saúde reforça vacina com 2,1 mi de doses',
  'governo-ve-tarifa-de-10-dos-eua-sobre-avioes-e-acucar-como-pressao-sobre-big-techs':
    'Tarifa de 10% dos EUA sobre aviões e açúcar',
  'camara-pode-votar-pl-4675-2025-mercados-digitais-regras-do-cade-para-big-techs':
    'Câmara vota PL 4.675: Cade e big techs',
  'ibge-expectativa-de-vida-2025-mulheres-80-1-anos-e-homens-73-5':
    'Expectativa de vida sobe a 76,9 anos, diz IBGE',
  'dino-suspende-14-emendas-de-flavio-bolsonaro-ao-orcamento-de-2027-r-79-3-milhoes':
    'Dino suspende 14 emendas de R$ 79,3 mi ao PLOA',
  'pl-2896-2022-senado-analisa-em-1-12-quarentena-de-estatais-de-3-anos-para-1-mes':
    'Senado analisa PL 2.896: quarentena de estatais',
  'pec-1-2025-fundo-constitucional-do-df-vai-ao-plenario-em-1-12-sem-correcao-automatica':
    'Senado vota PEC do Fundo Constitucional do DF',
  'cmn-amplia-em-r-1-bilhao-limite-de-credito-a-estados-e-municipios-para-r-31-6-bi':
    'CMN eleva limite de crédito a estados em R$ 1 bi',
  'nfs-e-de-aluguel-vale-em-1-12-pessoa-fisica-so-com-mais-de-3-imoveis-e-r-240-mil':
    'Nota fiscal de aluguel vale em 1º/12: quem emite',
  'igp-m-novembro-1-24-acumulado-6-26-aluguel-de-r-2-000-vai-a-r-2-125-20':
    'IGP-M de novembro: 1,24% e 6,26% em 12 meses',
  'trabuco-aceita-convite-de-lula-e-sera-ministro-da-fazenda-a-partir-de-2027':
    'Trabuco aceita comandar a Fazenda no governo Lula',
  'trabuco-febraban-primeira-fala-metas-fiscais-conter-gastos-e-estabilizar-a-divida':
    'Trabuco na Febraban: metas fiscais e dívida',
  'aposentadoria-2027-mulheres-60-anos-ou-94-pontos-e-homens-65-ou-104-pontos':
    'Aposentadoria 2027: 60/65 anos ou 94/104 pontos',
  'receita-bagagem-cota-de-us-1-000-no-aviao-e-us-500-por-terra-limites-de-20-unidades':
    'Bagagem: cota de US$ 1.000 e limite de 20 unidades',
  'anvisa-tirzepatida-retatrutida-sem-registro-4-produtos-apreendidos':
    'Anvisa proíbe tirzepatida e retatrutida sem registro',
  'pix-2027-indicador-de-fraude-mensagens-ofensivas-e-devolucao-simples-anunciados-pelo-bc':
    'Pix em 2027: fraude, mensagens e devolução',
  'cmo-aprova-relatorio-do-orcamento-de-2027-com-corte-de-r-2-09-bilhoes':
    'CMO aprova Orçamento 2027 com corte de R$ 2,09 bi',
  'bb-e-google-bloqueiam-77-mil-chamadas-do-golpe-da-falsa-central-4004-0001':
    'BB e Google bloqueiam 77 mil chamadas de golpe',
  'forca-nacional-do-sus-senado-aprova-pl-351-2019-e-texto-vai-a-sancao':
    'Senado aprova a Força Nacional do SUS (PL 351)',
  'inss-22-4-milhoes-de-beneficios-comprovaram-vida-ao-votar-nas-eleicoes-de-2026':
    'INSS: 22,4 mi renovaram prova de vida no voto',
  'trf1-derruba-suspensao-regras-do-vr-e-va-em-qualquer-maquininha-voltam-a-valer':
    'TRF1 derruba suspensão e regra do VR e VA volta',
  'decreto-13177-orcamento-2026-limites-por-ministerio-contencao-r-12-5-bi':
    'Decreto 13.177 detalha contenção do Orçamento',
  'orcamento-2026-governo-libera-r-3-43-bi-contencao-cai-para-r-12-63-bi':
    'Governo libera R$ 3,43 bi do Orçamento de 2026',
  'lei-benicio-cas-aprova-pl-2107-2026-seguranca-no-atendimento-pediatrico':
    'Lei Benício: CAS aprova segurança pediátrica',
  'plano-nacional-de-cultura-senado-aprova-pl-5894-2025-e-texto-vai-a-sancao':
    'Senado aprova o novo Plano Nacional de Cultura',
  'lc-239-ajuste-fiscal-sancionado-sem-vetos-meta-2027-r-18-7-bi':
    'Ajuste fiscal sancionado sem vetos: LC 239/2026',
  'dolar-fecha-a-r-5-51-cai-7-na-semana-e-juros-futuros-despencam-com-trabuco-na-fazenda-em-27-11':
    'Dólar fecha a R$ 5,51 e cai 7% na semana',
  'dolar-fecha-a-r-5-74-ibovespa-dispara-6-07-a-176-8-mil-pontos-em-26-11':
    'Ibovespa sobe 6,07% e dólar cai a R$ 5,74 em 26/11',
  'dolar-cai-a-r-5-82-ibovespa-sobe-1-58-a-166-7-mil-pontos-e-embraer-perde-4-em-25-11':
    'Dólar cai a R$ 5,82 e Ibovespa sobe 1,58% em 25/11',
  'dolar-fecha-a-r-5-91-ibovespa-cai-0-43-a-164-mil-pontos-e-vale-despenca-5-5-em-24-11':
    'Dólar a R$ 5,91 e Ibovespa em queda de 0,43%',
  'dolar-fecha-a-r-5-92-apos-tocar-r-6-ibovespa-cai-0-95-e-petrobras-recua-mais-de-3':
    'Dólar fecha a R$ 5,92 e Ibovespa cai 0,95%',
  'camara-aprova-ajuste-fiscal-plp-299-por-353-a-128-e-texto-vai-a-sancao':
    'Câmara aprova ajuste fiscal e texto vai à sanção',
  'portaria-mte-2041-escala-5x2-dois-repousos-divisor-210-e-200':
    'Portaria 2.041: 2 repousos e divisor 210 na 5x2',
  'cgsn-196-simples-nacional-cbs-ibs-entram-em-2027-e-vendas-nao-recebidas-vao-para-dezembro':
    'CGSN 196: CBS e IBS no Simples em 2027',
  'sarampo-sp-encerra-transmissao-apos-3-meses-sem-casos-dose-zero-de-6-a-11-meses':
    'Sarampo: SP encerra transmissão dos casos importados',
  'anvisa-proibe-xampu-em-barra-anticaspa-infantil-resolucao-re-4511':
    'Anvisa proíbe xampu anticaspa com rótulo infantil',
  'senado-vota-estatuto-do-aprendiz-24-11-pl-6461-2019':
    'Estatuto do Aprendiz vai a voto no Senado em 24/11',
  'senado-adia-estatuto-do-aprendiz-pl-6461-votacao-na-proxima-terca':
    'Senado adia o Estatuto do Aprendiz para terça',
  'marinho-portarias-jornadas-especiais-ate-30-11-acordos-5x2-ate-16-12':
    'Jornadas especiais: portarias até a semana de 30/11',
  'senado-aprova-pl-4186-prazo-de-20-anos-reparacao-crime-sexual-infancia':
    'PL 4.186: 20 anos para reparação por crime sexual',
  'stf-marca-para-4-12-julgamento-da-lei-da-dosimetria-4-acoes-plenario-virtual':
    'STF julga Lei da Dosimetria em 4/12 no virtual',
  'receita-657-mil-pedidos-simples-nacional-1-milhao-ibs-cbs-cancelamento-ate-20-de-dezembro':
    'Simples 2027: 657 mil pedidos, cancelar até 20/12',
  'inss-calendario-2027-janeiro-comeca-em-25-1-e-vai-ate-5-2':
    'INSS 2027: pagamentos começam em 25/1',
  'receita-consulta-publica-altas-rendas-e-dividendos-vai-ate-13-12':
    'Consulta da Receita sobre altas rendas vai a 13/12',
  'inss-dezembro-2026-calendario-22-de-dezembro-a-8-de-janeiro':
    'INSS dezembro 2026: pagamentos de 22/12 a 8/1',
  'comissao-aprova-pl-7195-empresas-avisar-candidatos-resultado-em-30-dias':
    'PL obriga empresa a avisar candidato em até 30 dias',
  'senacon-notifica-plataformas-black-friday-72-horas':
    'Senacon notifica 5 plataformas na Black Friday',
  'desemprego-cai-em-8-ufs-pernambuco-tem-8-6-e-santa-catarina-2-2':
    'Desemprego por UF: PE 8,6% e SC 2,2%',
  'sarampo-brasil-mantem-status-livre-70-casos-em-2026-vacina-gratis-ate-59-anos':
    'Sarampo: Brasil segue livre, com 70 casos em 2026',
  'covid-19-saude-envia-doses-extras-sp-500-mil-rj-350-mil-e-mg-290-mil':
    'Covid-19: doses extras da vacina para 10 estados',
  'prisma-fiscal-novembro-deficit-r-53-4-bi-2026-divida-87-3-pib-2027':
    'Prisma Fiscal: déficit de R$ 53,4 bi em 2026',
  'senado-aprova-marco-legal-implantes-cirurgicos-pl-6683-vai-a-sancao':
    'Senado aprova regras para implantes cirúrgicos',
  'mpox-casos-caem-90-em-relacao-a-2022-saude-envia-3850-doses-em-novembro':
    'Mpox: casos caem 90% e Saúde envia 3.850 doses',
  'fies-pre-selecionados-tem-ate-18-11-para-validar-dados-e-lista-de-espera-sai-de-25-a-30-11':
    'Fies: validar dados até 18/11 e lista de espera',
  'receita-descarta-punir-erro-de-boa-fe-na-reforma-tributaria-apuracao-assistida-em-teste':
    'Receita descarta punir erro de boa-fé na CBS e IBS',
  'anvisa-suspende-suplementos-norvy-nutrymed-morbach-e-manda-recolher-os-produtos':
    'Anvisa suspende suplementos de 3 empresas',
  'abono-salarial-276-mil-ainda-nao-sacaram-r-304-8-milhoes-prazo-termina-em-28-de-dezembro':
    'Abono salarial: 276 mil não sacaram, prazo 28/12',
  'mei-perdao-automatico-lc-238-divida-ate-13-10-vale-em-1-1-2027':
    'Perdão do MEI é automático e vale em 1/1/2027',
  'free-flow-pedagio-quite-ate-16-11-sem-multa-autuacao-comeca-em-17-11':
    'Free flow: pague até 16/11 e evite multa',
  'stf-tem-4-votos-para-manter-escala-5x2-em-16-12-votacao-termina-em-16-11':
    'STF tem 4 votos pela escala 5x2 em 16/12',
  'stf-fux-interrompe-julgamento-da-escala-5x2-liminar-vale-e-sessao-sem-data':
    'Fux interrompe julgamento da escala 5x2 no STF',
  'stf-dino-escala-5x2-sera-julgada-no-merito-liminar-vale-e-inicio-segue-em-16-12':
    'Escala 5x2 será julgada no mérito pelo STF',
  'stf-motta-e-alcolumbre-pedem-pauta-da-lei-da-dosimetria-moraes-promete-resposta':
    'Lei da Dosimetria: Congresso pede pauta no STF',
  'ibc-br-outubro-2026-atividade-sobe-0-1-e-acumula-1-2-no-ano':
    'IBC-Br sobe 0,1% em outubro e 1,2% no ano',
  'industria-confianca-icei-dezembro-2026-sobe-para-42-2-e-segue-abaixo-de-50':
    'Confiança da indústria sobe a 42,2 em dezembro',
  'governo-bloqueou-126-mil-sites-de-apostas-ilegais-e-removeu-383-apps-em-2026':
    'Governo bloqueia 126 mil sites de apostas',
  'inss-mutirao-12-e-13-de-dezembro-7-522-vagas-de-pericia-medica':
    'Mutirão do INSS em 12 e 13/12: 7.522 vagas',
  'dolar-fecha-a-r-5-75-e-ibovespa-cai-3-na-semana-em-11-12':
    'Dólar a R$ 5,75 e Ibovespa -3% na semana',
  'ibc-br-atividade-economica-cai-0-9-no-3o-trimestre-e-setembro-recua-0-2':
    'IBC-Br cai 0,9% no 3º trimestre e setembro, 0,2%',
  'decreto-5x2-assinado-divisor-da-hora-extra-cai-de-220-para-210-em-16-12':
    'Decreto 5x2: hora extra fica mais cara em 16/12',
  'dino-escala-5x2-transicao-8h24-liminar-adi-8041-e-8042':
    'Dino: 42h em 16/12 e jornada de 8h24 na transição',
  'inss-mutirao-28-e-29-de-novembro-18-082-vagas-pericia-e-avaliacao-social':
    'Mutirão do INSS 28 e 29/11: 18.082 vagas',
  'salario-de-novembro-quinto-dia-util-cai-em-sabado-5-12-prazo-e-pagamento':
    'Salário de novembro: prazo vai até sábado, 5/12',
  'inss-mutirao-14-e-15-de-novembro-7-959-vagas-pericia-e-avaliacao-social':
    'Mutirão do INSS 14 e 15/11: 7.959 vagas',
  'black-friday-inmetro-5-erros-compra-de-eletrodomesticos-etiqueta-ence':
    'Black Friday: 5 erros ao comprar eletrodomésticos',
  'loterias-caixa-pagam-premios-de-ate-r-2-428-80-via-pix-em-apostas-digitais':
    'Loterias Caixa: prêmio de até R$ 2.428,80 no Pix',
  'mega-da-virada-2026-apostas-ate-31-12-sorteio-1-1-premio-acima-de-r-1-bilhao':
    'Mega da Virada: apostas até 31/12, prêmio de R$ 1 bi',
  'cnu-3-2027-governo-estuda-prova-como-o-enem-e-1-3-mil-vagas-remanescentes':
    'CNU 3 em 2027: modelo como o Enem em estudo',
  'ipca-de-outubro-sobe-0-14-e-inflacao-em-12-meses-vai-a-4-63-conta-de-luz-cai':
    'IPCA de outubro: 0,14% e 4,63% em 12 meses',
  'mp-1376-senado-aprova-plv-16-2026-dividas-rurais-vai-a-sancao':
    'Senado aprova MP das dívidas rurais e vai à sanção',
  'pgdas-d-folha-de-12-meses-obrigatoria-simples-nacional-fim-do-regime-de-caixa':
    'PGDAS-D exige folha de 12 meses no Simples',
  'congresso-aprova-pln-1-2026-851-nomeacoes-e-1-821-cargos-na-receita-federal':
    'PLN 1/2026: 851 nomeações na Receita',
  'tesouro-nacional-vazamento-30-mil-cadastros-4-mil-chaves-pix-o-que-fazer':
    'Vazamento no Tesouro: 30 mil cadastros e Pix',
  'stf-encerra-processo-dos-planos-economicos-e-mantem-adesao-ao-acordo-ate-junho-de-2027':
    'STF encerra planos econômicos; adesão até jun/2027',
  'senado-aprova-ajuste-fiscal-plp-299-por-45-a-31-e-texto-segue-para-a-camara':
    'Senado aprova ajuste fiscal por 45 a 31',
  'pacote-fiscal-de-ate-r-60-bilhoes-limita-despesas-a-2-e-corta-incentivos-em-20':
    'Pacote fiscal de até R$ 60 bi: o que muda em 2027',
  'mp-1376-comissao-amplia-renegociacao-de-dividas-rurais-prazo-vai-a-31-10-plv-16-2026':
    'MP das dívidas rurais: prazo vai a 31/10 (PLV 16)',
  'poupanca-maior-saque-liquido-para-novembro-desde-1995-r-14-74-bilhoes':
    'Poupança: saque recorde de R$ 14,74 bi em novembro',
  'saques-da-poupanca-superam-depositos-em-r-8-88-bilhoes-em-outubro-e-saida-no-ano-vai-a-r-75-3-bi':
    'Saques da poupança: saída de R$ 8,88 bi em outubro',
  'cbs-regra-de-transicao-opcional-primeira-apuracao-em-fevereiro-de-2027':
    'CBS: regra de transição opcional em fev/2027',
  'congresso-aprova-r-152-4-bi-em-creditos-pln-23-r-149-4-bi-beneficios':
    'Congresso aprova R$ 152,4 bi em créditos de 2026',
  'camara-marca-sessao-extraordinaria-para-votar-o-ajuste-fiscal-plp-299-relator-pede-texto-sem-mudancas':
    'Câmara marca sessão para votar o ajuste fiscal',
  'senado-conclui-ajuste-fiscal-plp-299-rejeita-3-destaques-e-texto-vai-a-camara':
    'Senado conclui ajuste fiscal e texto vai à Câmara',
  'escolas-ferias-2027-copa-feminina-pl-3481-senado-aprova-e-vai-a-sancao':
    'Senado libera escolas a definir férias de 2027',
  'postes-pl-3220-2019-senado-aprova-regras-de-uso-compartilhado-e-vai-a-sancao':
    'Postes: Senado aprova regras e texto vai à sanção',
  'previdencia-contribuintes-chegam-a-68-7-milhoes-em-setembro-maior-numero-desde-2012':
    'Contribuintes da Previdência: 68,7 mi, recorde',
  'ajuste-fiscal-senado-remarca-destaques-para-18-11-e-camara-so-vota-depois':
    'Ajuste fiscal: destaques no Senado ficam p/ 18/11',
  'dolar-fecha-a-r-5-78-ibovespa-sobe-0-31-e-ajuste-fiscal-fica-para-18-11':
    'Dólar a R$ 5,78 e Ibovespa sobe 0,31% em 17/11',
  'senado-aprova-mp-1379-mais-r-13-5-bi-credito-exportadores-brasil-soberano-vai-a-sancao':
    'Senado aprova R$ 13,5 bi a exportadores: MP 1.379',
  'dolar-fecha-a-r-5-77-maior-valor-desde-abril-de-2025-ibovespa-cai-1-83-16-11':
    'Dólar a R$ 5,77 e Ibovespa cai 1,83% em 16/11',
  'dolar-fecha-a-r-5-657-sobe-2-63-na-semana-e-ibovespa-vai-a-172-mil-pontos-13-11':
    'Dólar a R$ 5,657 sobe 2,63% na semana',
  'dolar-fecha-a-r-5-65-ibovespa-cai-0-43-a-171-mil-pontos-pacote-fiscal-12-11':
    'Dólar a R$ 5,65 e Ibovespa a 171 mil pontos',
  'dolar-fecha-a-r-5-5628-ibovespa-sobe-0-42-a-172-mil-pontos-e-petrobras-lucra-r-39-75-bi':
    'Dólar a R$ 5,56 e Ibovespa a 172 mil pontos',
  'dolar-fecha-a-r-5-586-ibovespa-cai-0-52-dolar-no-maior-valor-desde-julho-de-2025':
    'Dólar fecha a R$ 5,586, o maior desde jul/2025',
  'caixa-libera-extrato-do-fgts-para-bancos-autorizacao-vale-90-dias-e-mostra-12-meses':
    'Extrato do FGTS para bancos: vale 90 dias',
  'dinheiro-esquecido-sobe-para-r-6-03-bilhoes-veja-como-consultar-no-banco-central':
    'Dinheiro esquecido sobe a R$ 6,03 bi: consulte',
  'stf-audiencia-escala-6x1-10-novembro-adi-8041-e-8042':
    'Escala 6x1: Dino descarta 40h em 16/12 no STF',
  'justica-suspende-regra-que-ampliou-vr-e-va-em-qualquer-maquininha':
    'Justiça suspende regra do VR e VA nas maquininhas',
  'gasolina-sem-tributos-prorrogada-ate-9-12-decreto-13-159':
    'Gasolina sem tributos federais vai até 9/12',
  'mpox-25-mil-doses-garantidas-sus-vacina-so-para-grupos-de-risco':
    'Mpox: 25 mil doses e vacina só para grupos',
  'senado-aprova-por-72-a-0-acesso-da-anp-a-notas-fiscais-de-combustiveis-vai-a-sancao':
    'Senado aprova acesso da ANP a notas fiscais',
  'pe-de-meia-universitario-r-700-por-mes-e-r-10-mil-ao-formar-previsto-para-2027':
    'Pé-de-Meia Universitário: R$ 700 por mês em 2027',
  'confaz-atualiza-precos-de-referencia-de-combustiveis-para-o-icms-a-partir-de-1-12':
    'ICMS dos combustíveis: novos preços desde 1º/12',
  'decreto-536-nomeacoes-sete-orgaos-federais-ibama-icmbio-fiocruz':
    'Decreto autoriza 536 nomeações em 7 órgãos federais',
  'cnu-2-novo-edital-300-2026-refaz-lista-de-espera-de-544-vagas-confira-no-diario-oficial':
    'CNU 2: novo edital refaz a lista de espera',
  'ata-do-copom-juros-restritivos-por-mais-tempo-ipca-de-2028-sobe-a-3-5':
    'Ata do Copom vê juros altos por mais tempo',
  'enem-2026-abstencao-de-36-no-2o-dia-gabarito-sai-em-18-de-novembro':
    'Enem 2026: 36% faltaram ao 2º dia',
  'enem-reaplicacao-pedido-de-16-a-20-de-novembro-provas-em-15-e-16-de-dezembro':
    'Enem 2026: reaplicação, pedido de 16 a 20/11',
  'enem-2026-gabarito-oficial-liberado-pelo-inep-notas-saem-em-18-de-janeiro-e-pedido-de-reaplicacao-vai-ate-20-de-novembro':
    'Enem 2026: gabarito sai e notas vêm em 18/01',
  'superavit-comercial-de-outubro-e-recorde-us-9-32-bi':
    'Superávit comercial de outubro: US$ 9,32 bi',
  'enem-2026-redacao-sobre-o-sus-nota-vai-ate-1-000-e-a-2a-prova-e-em-15-de-novembro':
    'Redação do Enem 2026 é sobre o SUS: nota até 1.000',
  'pec-da-seguranca-publica-aprovada-no-senado-por-75-a-0-falta-a-promulgacao':
    'PEC da Segurança aprovada no Senado por 75 a 0',
  'inss-atestmed-negado-tem-segunda-analise-em-10-dias-portaria-54-vale-desde-6-de-novembro':
    'Atestmed negado: 2ª análise em 10 dias, vale 6/11',
  'brasil-gera-121-3-mil-empregos-em-setembro-caged':
    'Caged: 121,3 mil vagas em setembro, 1,24 mi no ano',
  'black-friday-27-de-novembro-checklist-de-compra-segura-e-arrependimento-de-7-dias':
    'Black Friday 27/11: como conferir o desconto',
  'bancos-fecham-na-sexta-20-de-novembro-boletos-que-vencem-no-feriado-podem-ser-pagos-em-23-11':
    'Bancos fecham em 20/11: boleto paga em 23/11',
  'bc-vende-us-1-bilhao-em-leilao-e-dolar-chega-a-r-5-93-antes-de-voltar-a-r-5-90':
    'BC vende US$ 1 bi e dólar volta a R$ 5,90',
  'dolar-fecha-a-r-5-93-na-vespera-do-feriado-ibovespa-cai-0-78-e-b3-fecha-em-20-11':
    'Dólar fecha a R$ 5,93 e B3 não abre em 20/11',
  'agencias-do-inss-nao-abrem-em-20-11-meu-inss-e-central-135-eletronica-funcionam':
    'INSS: agências fechadas em 20/11, Meu INSS 24h',
  'dolar-fecha-a-r-5-87-com-alta-de-1-46-maior-valor-desde-abril-de-2025':
    'Dólar fecha a R$ 5,87, maior valor desde abr/2025',
  'pe-de-meia-parcela-extra-de-r-200-para-quem-fez-o-enem-repasse-previsto-de-22-2-a-1-3':
    'Pé-de-Meia: R$ 200 extra para quem fez o Enem',
  'feriados-de-novembro-de-2026-sexta-20-e-feriadao-dia-15-cai-no-domingo-e-quem-trabalha-recebe-em-dobro':
    'Feriados de novembro 2026: 20/11 é feriadão (sexta)',
  'igp-m-outubro-1-47-acumulado-5-24-aluguel-de-r-2-000-vai-a-r-2-104-80':
    'IGP-M de outubro: 1,47% e 5,24% em 12 meses',
  'sac-novas-regras-valem-desde-2-de-novembro-atendente-humano-das-8h-as-20h-e-espera-de-20-segundos':
    'SAC: novas regras valem desde 2/11 (Decreto 13.135)',
  'nfs-e-nacional-obrigatoria-para-empresas-do-simples-a-partir-de-1-de-novembro':
    'NFS-e Nacional obrigatória no Simples em 1º/11',
  'fies-vagas-remanescentes-2026-inscricao-ate-3-de-novembro-50-mil-vagas-e-renda-de-ate-3-salarios':
    'Fies: 50 mil vagas com inscrição até 3/11',
  'aneel-mantem-bandeira-verde-em-novembro-de-2026-conta-de-luz-sem-taxa-extra':
    'Bandeira verde em novembro: luz sem taxa extra',
  'pnad-desemprego-5-1-ate-outubro-renda-de-r-3-812-e-103-7-milhoes-de-ocupados':
    'Desemprego de 5,1% e renda de R$ 3.812',
  'nanoempreendedor-ate-r-55-mil-e-app-ate-r-220-mil-reforma-tributaria-2027':
    'Nano até R$ 55 mil e MEI de R$ 110 mil em 2027',
  'pnad-desemprego-3o-trimestre-5-2-menor-desde-2012-103-6-milhoes-ocupados':
    'Desemprego cai a 5,2%, o menor desde 2012',
  'gasolina-desoneracao-ate-31-1-desconto-cai-de-r-0-89-para-r-0-79-por-litro':
    'Gasolina: desconto cai a R$ 0,79 por litro em jan',
  'gasolina-sem-tributos-vence-9-11-r-0-89-por-litro-prorrogacao-nao-confirmada':
    'Gasolina sem tributos vale até 9/11: R$ 0,89/L',
  'chuva-forte-aviso-amarelo-inmet-centro-oeste-sudeste-13-e-14-de-novembro':
    'Aviso amarelo de chuva forte em 13 e 14/11',
  'gasolina-sem-tributos-ate-9-12-decreto-13-159-corte-de-r-0-89-por-litro':
    'Gasolina sem tributos vai até 9/12: corte R$ 0,89/L',
  'gasolina-cai-a-r-6-49-na-2a-semana-sem-tributos-federais-etanol-a-r-4-11':
    'Gasolina cai a R$ 6,49 e etanol fica em R$ 4,11',
  'chuva-intensa-inmet-17-de-novembro-avisos-laranja-ba-to-go-e-amarelo-em-mg-es-e-sul':
    'Inmet: aviso laranja de chuva em BA, TO e GO',
  'tupancireta-calamidade-publica-temporal-25-mil-afetados-19-8-mil-desalojados-rs':
    'Calamidade em Tupanciretã (RS): 25 mil afetados',
  'inmet-aviso-laranja-feriado-20-a-23-de-novembro-tempestades-sul-sp-ms-e-bahia':
    'Inmet: aviso laranja de tempestades de 20 a 23/11',
  'pacientes-de-cannabis-medicinal-passam-de-1-milhao-no-brasil-frasco-custa-de-r-352-a-r-650':
    'Pacientes de cannabis medicinal passam de 1 milhão',
  'cae-do-senado-analisa-em-8-12-a-aliquota-da-cbs-de-11-3-e-prazo-vai-ate-15-12':
    'CAE analisa CBS de 11,3% em 8/12; prazo vai a 15/12',
  'fazenda-cbs-efetiva-8-5-cae-senado-ate-15-de-dezembro':
    'CBS efetiva de 8,5%: Fazenda e Senado até 15/12',
  'tcu-aprova-cbs-de-11-3-para-2027-o-que-muda-para-o-consumidor':
    'TCU aprova CBS de 11,3% para 2027: o que muda',
  'pix-med-prazo-de-80-dias-e-nova-etapa-entre-bancos-vale-desde-26-de-outubro':
    'Pix: MED tem prazo de 80 dias para contestar golpe',
  'bolsa-familia-novembro-16-17-e-18-dezembro-10-11-e-14-calendario-do-nis':
    'Bolsa Família: datas de novembro e dezembro',
  'tesouro-recompra-ntn-b-leilao-de-tesouro-selic-cancelado-27-de-outubro':
    'Tesouro recompra NTN-B e cancela leilão de LFT',
  'imposto-seletivo-mp-sai-esta-semana-e-diesel-mantem-subvencao-de-r-2-12':
    'Imposto Seletivo: MP sai e diesel mantém R$ 2,12',
  'dieese-13o-r-399-bilhoes-99-7-milhoes-de-pessoas-media-r-3-720':
    '13º pode injetar R$ 399 bi, diz Dieese',
  'boletim-macrofiscal-fazenda-corta-pib-de-2027-a-1-8-e-eleva-ipca-a-4-5':
    'Fazenda corta PIB de 2027 a 1,8% e IPCA a 5,3%',
  'pib-3o-trimestre-sai-em-2-12-as-9h-bradesco-projeta-queda-de-0-2':
    'PIB do 3º tri sai em 2/12; Bradesco vê queda de 0,2%',
  'stf-julgamento-4-12-pedido-do-psd-por-segundo-turno-no-rio-vai-a-plenario-virtual-ate-15-12':
    'STF julga em 4/12 pedido de 2º turno no Rio',
  'camara-adia-votacao-da-pec-da-maioridade-penal-para-2-12-comissao-especial-reune-as-14h30':
    'PEC da maioridade penal: comissão vota em 2/12',
  'hpv-cas-aprova-vacina-gratis-de-9-a-25-anos-pl-4829-vai-a-camara':
    'HPV: vacina no SUS até 25 anos passa em comissão',
  'hpv-resgate-vacinal-vai-ate-31-12-jovens-de-15-a-19-anos-sem-registro-podem-se-vacinar-no-sus':
    'Vacina HPV: resgate de 15 a 19 anos vai até 31/12',
  'igp-di-novembro-1-70-alimentos-sobem-e-indice-chega-a-6-80-em-12-meses':
    'IGP-DI sobe 1,70% em novembro, 6,80% em 12 meses',
  'pix-bate-recorde-330-5-milhoes-de-transacoes-em-um-dia-4-12':
    'Pix bate recorde: 330,5 milhões em um dia',
  'industria-precisa-qualificar-20-3-milhoes-de-trabalhadores-ate-2030-senai':
    'Indústria: 20,3 milhões a qualificar até 2030',
  'focus-28-dezembro-ultimo-focus-de-2026-ipca-5-21-pib-de-2026-cai-a-1-67-e-selic-de-2027-fica-em-12-75':
    'Último Focus de 2026: IPCA 5,21% e Selic 12,75%',
  'focus-7-dezembro-ipca-2027-sobe-a-5-32-pib-de-2027-cai-a-0-71-e-selic-fica-em-13-75':
    'Focus: IPCA de 2027 a 5,32% e PIB a 0,71%',
  'anvisa-aprova-ozivy-e-glinovy-duas-novas-canetas-de-semaglutida':
    'Anvisa aprova Ozivy e Glinovy, de semaglutida',
  'focus-30-novembro-ipca-2027-sobe-a-5-19-pib-de-2027-cai-a-0-90-e-dolar-vai-a-r-5-60':
    'Focus: IPCA de 2027 a 5,19% e dólar a R$ 5,60',
  'focus-23-novembro-ipca-2027-sobe-a-5-12-selic-de-2027-vai-a-13-e-dolar-a-r-5-55':
    'Focus: dólar a R$ 5,55 e Selic de 2027 a 13%',
  'focus-16-novembro-ipca-2026-cai-a-5-11-ipca-2027-sobe-a-5-00-e-dolar-vai-a-r-5-40':
    'Focus: IPCA de 2027 sobe a 5,00%, dólar a R$ 5,40',
  'bb-lucro-cai-66-5-3t26-inadimplencia-agro-projecao-2026-r-9-a-11-bi':
    'Lucro do BB cai 66,5% no 3º trimestre de 2026',
  'stf-valida-valor-no-pedido-de-acoes-trabalhistas-adi-6002':
    'STF exige valor em ação trabalhista, com estimativa',
  'stf-piso-professores-estados-e-municipios-ate-fim-do-ano':
    'STF: estados e municípios devem pagar o piso docente',
  'contas-externas-deficit-de-us-4-bi-em-outubro-e-us-60-6-bi-em-12-meses':
    'Contas externas: déficit de US$ 4 bi em outubro',
  'ccj-aprova-pl-1229-2024-teste-de-embriaguez-para-motorista-que-causar-acidente':
    'CCJ aprova teste de embriaguez após acidente',
  'ccj-aprova-pl-3595-2021-fiador-pode-ser-ressarcido-com-imovel-do-inquilino-inadimplente':
    'CCJ: fiador de aluguel poderá cobrar o inquilino',
  'governo-deve-renovar-subvencao-de-r-2-12-ao-diesel-por-30-dias':
    'Diesel: subvenção de R$ 2,12 deve ir a mais 30 dias',
  'diesel-importado-perde-subvencao-de-r-1-40-e-rodoviario-mantem-r-2-12':
    'Diesel importado perde subvenção de R$ 1,40',
  'dolar-sobe-8-21-a-r-5-403-e-bolsa-cai-13-88-o-que-muda-para-o-seu-bolso':
    'Dólar a R$ 5,403 e bolsa -13,88%: o que muda',
  'dolar-fecha-a-r-5-486-e-ibovespa-tem-6a-queda-seguida-o-que-muda-no-seu-bolso':
    'Dólar a R$ 5,486 e Ibovespa em 6ª queda',
  'brasil-tem-o-maior-juro-real-do-mundo-9-05-contra-media-de-1-27-e-selic-esta-em-13-75':
    'Brasil tem o maior juro real: 9,05% ao ano',
  'cmn-resolucao-5345-bancos-enviam-dados-de-tributos-ao-bc-desde-2028':
    'CMN: bancos enviam dados de tributos ao BC em 2028',
  'anatel-consulta-publica-autenticacao-de-chamadas-outubro-de-2027':
    'Anatel quer autenticar chamadas até out/2027',
  'anatel-manda-bloquear-sms-de-codigos-nao-registrados-prazo-de-ate-90-dias':
    'Anatel manda bloquear SMS de códigos sem registro',
  'dolar-fecha-a-r-5-511-sobe-1-20-na-semana-e-ibovespa-vai-a-168-mil-pontos':
    'Dólar a R$ 5,511 e +1,20% na semana: o que muda',
  'copom-4-de-novembro-selic-13-75-focus-preve-13-25-no-fim-de-2026':
    'Copom decide a Selic em 4/11: o que esperar',
  'copom-mantem-selic-em-13-75-por-unanimidade-o-que-muda-no-seu-bolso':
    'Copom mantém Selic em 13,75%: o que muda',
  'imposto-seletivo-mp-1-399-define-aliquotas-e-cobranca-comeca-em-2-de-fevereiro-de-2027':
    'Imposto Seletivo: MP define alíquotas para 2027',
  'decreto-escala-6x1-segunda-9-de-novembro-8-folgas-por-mes-o-que-muda':
    'Decreto da escala 6x1 sai em 9/11: 8 folgas por mês',
  'gasolina-na-bomba-quase-nao-cai-anp-mostra-r-6-53-na-1a-semana-sem-tributos-federais':
    'Gasolina a R$ 6,53: o corte de tributos chegou?',
  'aposentadoria-especial-de-agentes-de-saude-ec-140-idade-minima-de-57-e-60-anos':
    'Aposentadoria de agentes de saúde: 57 e 60 anos',
  'dolar-fecha-a-r-4-993-e-cai-1-58-na-semana-o-que-muda-para-quem-compra-e-viaja':
    'Dólar fecha a R$ 4,993 e cai 1,58% na semana',
  'restituicao-ir-lote-residual-184-mil-contribuintes-credito-em-30-de-outubro':
    'Restituição IR: lote residual paga em 30/10',
  '13o-salario-2026-primeira-parcela-ate-30-de-novembro-e-segunda-ate-18-de-dezembro':
    '13º salário 2026: 1ª parcela 30/11, 2ª 18/12',
  'ipca-15-de-dezembro-sobe-0-67-e-ano-fecha-em-5-08-acima-do-teto-passagem-aerea-dispara':
    'IPCA-15 de dez: 0,67% e 5,08% em 2026',
  'das-mei-2027-sobe-para-r-88-15-comercio-e-r-92-15-servicos-com-salario-minimo-de-r-1743':
    'DAS do MEI em 2027: R$ 88,15 no comércio',
  'bandeira-verde-em-janeiro-de-2027-aneel-conta-de-luz-sem-taxa-extra':
    'Bandeira verde em janeiro de 2027: sem taxa extra',
  'licenca-paternidade-sobe-para-10-dias-em-1-1-2027-lei-15371-quem-recebe':
    'Licença-paternidade de 10 dias em 1º/1/2027',
  'ipca-15-de-novembro-sai-em-26-11-coleta-de-15-10-a-16-11-e-inflacao-em-12-meses-esta-em-4-63':
    'IPCA-15 de novembro sai em 26/11: o que esperar',
  'ipca-15-de-novembro-sobe-0-22-inflacao-em-12-meses-vai-a-4-64-tomate-dispara-38-92':
    'IPCA-15 sobe 0,22% e vai a 4,64% em 12 meses',
  'ipca-15-de-outubro-sobe-0-32-e-inflacao-em-12-meses-vai-a-4-62-tomate-puxa-a-alta':
    'IPCA-15 de outubro: 0,32% e 4,62% em 12 meses',
  'gas-do-povo-completa-1-ano-15-milhoes-de-familias-e-r-5-5-bilhoes-em-24-11':
    'Gás do Povo faz 1 ano com 15 milhões de famílias',
  'gas-do-povo-prorrogado-ate-19-11-2031-mp-1-400-e-3-1-milhoes-de-vales-em-10-11':
    'Gás do Povo prorrogado até 2031 pela MP 1.400',
  'gas-do-povo-recarga-todo-dia-10-proxima-em-10-de-novembro-quem-recebe-e-quanto-vale':
    'Gás do Povo: recarga todo dia 10, próxima em 10/11',
  'petrobras-plano-us-122-bi-2027-2031-dividendo-extra-r-15-6-bi-data-com-7-12':
    'Petrobras: plano de US$ 122 bi e extra de R$ 1,21',
  'arrecadacao-federal-recorde-de-r-294-bilhoes-em-outubro-alta-real-de-7-28':
    'Arrecadação bate recorde: R$ 294 bi em outubro',
  'arrecadacao-federal-recorde-de-r-239-4-bilhoes-em-setembro-o-que-a-alta-de-5-62-significa-para-voce':
    'Arrecadação recorde: R$ 239,4 bi em setembro',
  'segundo-turno-25-de-outubro-quem-nao-votar-paga-multa-de-r-3-51-e-prazo-para-justificar':
    '2º turno: multa de R$ 3,51 e como justificar',
  'desenrola-3-0-edital-de-r-90-bi-em-dividas-de-ate-r-10-mil-desconto-minimo-de-90':
    'Desenrola 3.0: edital de R$ 90 bi, desconto de 90%',
  'antecipacao-do-saque-aniversario-do-fgts-cai-para-3-parcelas-e-r-1-500-em-1-de-novembro':
    'FGTS: corte para 3 parcelas foi adiado',
  'fgts-antecipacao-cinco-saques-adiada-ate-31-de-marco-de-2027':
    'FGTS: antecipação de 5 saques vai a 31/03/2027',
  'prazo-do-simples-nacional-2027-termina-hoje-e-ibs-cbs-tem-escolha-ate-30-de-outubro':
    'Simples Nacional 2027: prazo até 15/10; IBS e CBS',
  'pacote-mei-perdao-de-r-12-6-bilhoes-pix-de-ate-r-5-mil-e-teto-de-r-110-mil':
    'Prospera MEI: sanção, limites e regras do Pix MEI',
  'gasolina-sem-tributos-federais-por-30-dias-desoneracao-de-r-0-89-por-litro':
    'Gasolina sem tributos federais: R$ 0,89 por litro',
  'pgfn-semana-regularizacao-tributaria-adesao-ate-9-de-outubro-desconto-ate-100-em-juros-e-multas':
    'PGFN: semana de regularização, desconto até 100%',
  'pix-por-aproximacao-sem-teto-de-r-500-como-ajustar-o-limite-no-app':
    'Pix por aproximação sem teto de R$ 500: ajuste',
  'focus-inflacao-5-01-selic-13-5-fim-de-2026-o-que-o-mercado-preve':
    'Focus: inflação de 5,01% e Selic de 13,5% em 2026',
  'pgfn-fgts-empregadores-negociar-divida-desconto-ate-29-de-janeiro':
    'PGFN: dívida de FGTS de empregadores, desconto',
  'quinto-dia-util-de-outubro-2026-prazo-do-salario-vai-ate-6-de-outubro':
    'Quinto dia útil de outubro 2026: prazo do salário',
  'vale-refeicao-e-alimentacao-cartao-em-qualquer-maquininha-prazo-termina-em-novembro-de-2026':
    'Vale-refeição: cartão em qualquer maquininha',
  'ipca-de-setembro-sobe-0-82-e-inflacao-em-12-meses-chega-a-4-58':
    'IPCA de setembro: 0,82% e 4,58% em 12 meses',
  'pix-automatico-na-conta-salario-a-partir-de-1-de-julho-de-2027':
    'Pix Automático na conta-salário a partir de 2027',
  'receita-envia-cartas-a-498-mil-contribuintes-na-malha-fina-ate-20-de-outubro':
    'Malha fina: Receita envia 498 mil cartas',
  'votar-vale-como-prova-de-vida-do-inss-veja-quem-nao-precisa-fazer':
    'Votar vale como prova de vida do INSS em 2026',
  'inss-outubro-2026-calendario-de-pagamento-26-de-outubro-a-9-de-novembro':
    'INSS: pagamento de outubro começa em 26/10',
  'inss-novembro-2026-calendario-24-de-novembro-e-13o-para-quem-comecou-em-maio':
    'INSS novembro: datas de 24/11 a 7/12 e 13º novo',
  'salario-minimo-2027-orcamento-preve-r-1-741-veja-o-que-muda':
    'Salário mínimo 2027: Orçamento prevê R$ 1.741',
  'saque-aniversario-fgts-outubro-2026-ate-31-de-dezembro-quanto-sai':
    'Saque-aniversário FGTS: nascidos em outubro',
  'bolsa-familia-691-outubro-2026-calendario':
    'Bolsa Família: mínimo de R$ 691 em outubro',
  'dinheiro-esquecido-em-bancos-chega-a-r-5-79-bilhoes-veja-como-consultar':
    'Dinheiro esquecido em bancos: R$ 5,79 bilhões',
  'selic-13-75-o-que-muda-para-quem-investe-e-para-quem-deve':
    'Selic em 13,75%: o que muda para você',
  'salario-minimo-2026-r-1-621-o-que-ele-muda-no-seu-bolso':
    'Salário mínimo de R$ 1.621: o que muda',
  'mei-2026-das-de-r-81-05-limite-de-r-81-mil-e-multa-por-atraso':
    'MEI 2026: DAS de R$ 81,05 e limite de R$ 81 mil',
  'inss-de-autonomo-e-socio-20-11-ou-5-qual-plano-vale-a-pena':
    'INSS de autônomo: 20%, 11% ou 5%? Veja o custo',
  'abono-salarial-2026-prazo-para-sacar-vai-ate-30-de-dezembro':
    'Abono salarial 2026: saque até 30 de dezembro',
  'desenrola-mei-pequeno-valor-desconto-dividas':
    'Desenrola MEI: desconto de 50% e como aderir',
  'inss-paga-afastamento-de-ate-6-meses-a-mulheres-com-medida-protetiva':
    'INSS paga afastamento de até 6 meses a vítimas',
  'pe-de-meia-7a-parcela-de-r-200-sai-de-19-a-26-de-outubro-veja-as-datas':
    'Pé-de-Meia: 7ª parcela de R$ 200 em 19 a 26/10',
  'fim-da-escala-6x1-senado-aprova-pec-veja-quando-comeca-e-o-que-muda':
    'Fim da escala 6x1: emenda promulgada e transição',
  'abono-salarial-lote-complementar-1-milhao-de-trabalhadores-recebe-desde-15-de-outubro':
    'Abono salarial: lote extra paga 1,03 milhão',
  'bc-ofertas-de-credito-novas-regras-2027':
    'BC muda ofertas de crédito: regras a partir de 2027',
  'pis-pasep-antigo-fundo-caixa-paga-26-de-outubro-e-pedido-ate-31-de-outubro-sai-em-25-de-novembro':
    'Antigo PIS/Pasep: pedido até 31/10, crédito em 25/11',
  'tarifa-zero-pec-18-fins-de-semana-e-feriados-r-12-bilhoes-em-2027':
    'PEC da tarifa zero: ônibus grátis em fins de semana',
  'bancos-fecham-no-feriado-de-finados-2-de-novembro-boletos-pagam-3-de-novembro':
    'Bancos fecham em Finados: boleto paga em 3/11',
  'inss-biometria-e-golpe-beneficio-nao-sera-bloqueado-para-quem-ja-recebe':
    'INSS desmente bloqueio por falta de biometria',
  'enem-2026-provas-8-e-15-de-novembro-portoes-fecham-as-13h-e-pe-de-meia-paga-r-200':
    'Enem 2026: provas 8 e 15/11, portões fecham 13h',
  'mp-das-bets-stf-audiencia-3-de-novembro-saldo-devolvido-ate-14-de-outubro':
    'MP das bets: STF ouve setor e governo em 3/11',
  'fux-suspende-acoes-contra-a-mp-das-bets-ate-o-stf-julgar-adi-8027':
    'Fux suspende ações contra a MP das bets no STF',
  'feirao-limpa-nome-2026-desconto-ate-99-e-prazo-ate-6-de-dezembro-em-7-mil-agencias':
    'Feirão Limpa Nome: até 99% de desconto até 6/12',
  'orcamento-2027-comissoes-propoem-r-85-9-bi-em-emendas-calendario-ate-17-12':
    'Orçamento 2027: R$ 85,9 bi em emendas e voto 17/12',
  'pe-de-meia-parcela-de-r-200-sai-de-21-a-28-12-nona-e-ultima-do-ano':
    'Pé-de-Meia: parcela de R$ 200 de 21 a 28/12',
  'pe-de-meia-parcela-de-r-200-comeca-em-23-11-frequencia-de-setembro-vai-ate-30-11':
    'Pé-de-Meia: parcela de R$ 200 começa em 23/11',
  'receita-lote-residual-irpf-2026-223-mil-restituicoes-r-666-milhoes-credito-em-30-11':
    'Lote residual do IR: crédito em 30/11',
  'receita-lote-residual-irpf-dezembro-141-mil-restituicoes-r-498-milhoes-credito-30-12':
    'Lote residual do IR: crédito em 30/12',
  'mpox-rio-suspende-vacinacao-por-falta-de-doses-8-mil-vacinados-e-315-casos-na-cidade':
    'Mpox: Rio suspende vacina por falta de doses',
  'open-finance-iniciador-actions-automatiza-transferencias-entre-contas-proprias-via-pix':
    'Open Finance: automação de transferências via Pix',
  'endividamento-das-familias-50-em-setembro-renda-comprometida-29-e-inadimplencia-do-credito-livre-8-2':
    'Endividamento das famílias chega a 50%, diz BC',
  'cmn-bc-cartao-reduz-limite-rotativo-3-faturas-em-6-meses-regras-valem-de-julho-de-2027':
    'Cartão: limite cai para quem usa o rotativo',
  'caged-de-outubro-marinho-apresenta-em-30-11-as-14h30':
    'Caged de outubro: coletiva em 30/11, às 14h30',
  'aneel-mantem-bandeira-verde-em-dezembro-de-2026-terceiro-mes-seguido-sem-taxa-extra':
    'Bandeira verde em dezembro: luz sem taxa extra',
  'enade-2026-18-areas-prova-domingo-29-11-portoes-fecham-as-13h':
    'Enade 2026: prova em 29/11, portões fecham às 13h',
  'tesouro-direto-outubro-2026-vendas-de-r-10-56-bilhoes-estoque-de-r-285-2-bilhoes-e-3-99-milhoes-de-investidores-ativos':
    'Tesouro Direto: R$ 10,56 bi vendidos em outubro',
  'esocial-prazo-15-de-janeiro-atualizar-jornadas-regras-de-42-horas-valem-desde-16-12':
    'eSocial: prazo de 15/01 para atualizar jornadas',
  'ibge-muda-cesta-do-ipca-em-2027-plano-de-saude-pesa-5-95-e-cuiaba-entra-na-pesquisa':
    'IPCA 2027: nova cesta e plano de saúde com 5,95%',
  'biometria-cin-prazo-31-12-beneficios-sociais-quem-precisa-e-como-agendar':
    'Biometria para benefício social: prazo é 31/12',
  'ibge-pobreza-cai-a-24-8-em-2025-menor-taxa-da-serie':
    'IBGE: pobreza cai a 24,8%, menor da série',
  'escala-5x2-portaria-2141-telemarketing-36-horas-a-partir-de-16-12':
    'Escala 5x2: regras do telemarketing e jornalistas',
  'fenabrave-novembro-2026-carros-e-leves-262-mil-alta-de-15-7':
    'Carros: melhor novembro desde 2014, alta de 15,7%',
  'onda-de-calor-confirmada-barreiras-11-dias-chuva-volta-em-24-12':
    'Onda de calor confirmada: Barreiras tem 11 dias',
  'das-mei-novembro-2026-vence-21-12-valores-e-multa':
    'DAS do MEI de novembro vence em 21/12: veja valores',
  'pix-limite-noturno-r-7-mil-bc-fins-de-semana-1-03-2027':
    'BC limita a R$ 7 mil dinheiro recebido à noite',
  'concurso-receita-federal-edital-publicado-146-vagas-inscricoes-de-21-12-a-4-2-prova-em-21-3':
    'Concurso Receita: inscrições de 21/12 a 4/2',
  'arrecadacao-federal-recorde-de-r-253-9-bilhoes-em-novembro-alta-real-de-6-84':
    'Arrecadação federal recorde: R$ 253,9 bi em nov',
  'receita-transacao-r-30-bilhoes-americanas-raizen-creditos-fiscais':
    'Receita fecha R$ 30 bi em acordos tributários',
  'mpox-saude-distribui-25-mil-doses-e-pede-mais-127-mil':
    'Mpox: Saúde distribui 25 mil doses e pede 127 mil',
  'fux-homologa-acordo-do-brb-caixa-empresta-r-3-bi-e-banco-segue-publico':
    'Fux homologa acordo do BRB; Caixa dá R$ 3 bi',
  'lei-15579-sancionada-prazo-de-20-anos-para-pedir-reparacao-por-crime-sexual-na-infancia':
    'Lei 15.579: 20 anos para pedir reparação por abuso',
  'brigadista-florestal-pl-3485-2024-vai-a-sancao':
    'Brigadista florestal: Senado aprova profissão',
  'negociacao-coletiva-servico-publico-pl-1893-volta-a-camara':
    'Negociação coletiva de servidores volta à Câmara',
  'mp-1409-precatorios-fundef-r-3-bilhoes-saude':
    'MP 1.409: R$ 3,02 bi para precatórios do Fundef',
  'cota-de-tela-2027-decreto-13214-cinemas-sessoes-filmes-brasileiros':
    'Cota de tela 2027: 7,5% a 16% de filmes nacionais',
  'gas-do-povo-novos-precos-de-referencia-2027-revendas-portaria-mme-mf-7':
    'Gás do Povo: novos valores às revendas em 2027',
  'salario-paternidade-pedido-no-inss-a-partir-de-1-1-2027-decreto-13213':
    'Salário-paternidade: pedido no INSS em 1º/1/2027',
  'lei-15601-contrato-de-primeiro-emprego-vale-para-jovens-de-18-a-29-anos':
    'Lei 15.601: contrato de primeiro emprego já vale',
  'lei-15605-sustentacao-oral-em-habeas-corpus-passa-a-valer-em-todo-o-pais':
    'Lei 15.605: sustentação oral em habeas corpus',
  'desemprego-cai-a-5-0-no-trimestre-ate-novembro-menor-da-serie-renda-media-sobe-a-r-3-843':
    'Desemprego cai a 5,0%, menor da série do IBGE',
  'notificacao-eletronica-de-multas-de-transito-vale-para-todo-o-pais-a-partir-de-1-1-2027-sne-cnh-do-brasil':
    'Multa de trânsito eletrônica vale em 1º/1/2027',
  'lei-15598-idade-maxima-de-35-anos-para-concursos-de-pm-e-bombeiros-vale-em-todo-o-pais':
    'Lei 15.598: limite de 35 anos em concurso de PM',
  'lei-15597-simbolo-de-acessibilidade-visao-monocular-obrigatorio-em-locais-e-servicos':
    'Lei 15.597: símbolo da visão monocular em locais',
  'mega-da-virada-sete-apostas-dividem-r-905-milhoes-sena-paga-r-129-3-milhoes':
    'Mega da Virada: 7 apostas dividem R$ 905 milhões',
};

/** Título usado em <title>, Open Graph e Twitter; cai para o título completo. */
export function metaTitleOf(document: Pick<ContentDocument, 'slug' | 'title'>) {
  return metaTitles[document.slug] ?? document.title;
}
