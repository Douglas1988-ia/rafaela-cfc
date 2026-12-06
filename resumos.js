// Resumos e macetes — baseados no "Guia Completo de Aprovação – Exame do CFC (FGV) – 6 Blocos"
const RESUMOS = [
{titulo:"Bloco 1 — Raio-X da prova (FGV)", html:`
<p>Para passar no Exame de Suficiência você <b>não precisa gabaritar</b>: precisa acertar <b>25 de 50 questões (50%)</b>. A FGV cobra textos longos, situações-problema e a letra das Normas Brasileiras de Contabilidade (NBCs/CPCs).</p>
<table><tr><th>Disciplina</th><th>Qtd. média</th><th>Foco</th></tr>
<tr><td>Contabilidade Geral</td><td>17 a 20</td><td>O coração da prova (quase 40%): Balanço, DRE, DFC, DVA, CPC 00, Estoques, Imobilizado, Impairment e Provisões.</td></tr>
<tr><td>Contabilidade de Custos</td><td>4 a 5</td><td>Absorção, Variável, Margem de Contribuição e Ponto de Equilíbrio.</td></tr>
<tr><td>Ética (NBC PG)</td><td>3 a 4</td><td>NBC PG 01 e NBC PG 100. Pouca matéria e alta cobrança.</td></tr>
<tr><td>Auditoria e Perícia</td><td>4 a 5</td><td>Tipos de opinião, evidências, Laudo x Parecer.</td></tr>
<tr><td>Contabilidade Pública</td><td>3 a 4</td><td>Estágios da receita e da despesa, Restos a Pagar, VPA/VPD.</td></tr>
<tr><td>Análise de Balanços</td><td>3 a 4</td><td>Liquidez, Endividamento, ROE/ROA, Prazos Médios.</td></tr>
<tr><td>Direito, Português e Matemática</td><td>8 a 11</td><td>Interpretação, LTDA x S.A., Tributário básico, Juros Compostos/VP.</td></tr></table>
<p class="macete">Dominando Contabilidade Geral + Custos + Ética + Auditoria/Perícia, você já disputa cerca de 32 questões. Garanta esses blocos primeiro!</p>`},

{titulo:"Bloco 2 — Contabilidade Geral 💎", html:`
<h4>2.1 Natureza das contas e regimes</h4>
<ul><li><b>Ativo:</b> bens e direitos. Aumenta a <b>débito</b>, diminui a crédito.</li>
<li><b>Passivo:</b> obrigações com terceiros. Aumenta a <b>crédito</b>, diminui a débito.</li>
<li><b>Patrimônio Líquido:</b> PL = Ativo − Passivo.</li>
<li><b>Regime de Competência (obrigatório):</b> registra quando acontece o fato gerador, independentemente de pagamento ou recebimento.</li>
<li><b>Regime de Caixa:</b> registra só quando o dinheiro entra ou sai.</li></ul>
<p class="macete">A-D / P-C: Ativo e Despesa aumentam a Débito; Passivo, PL e Receita aumentam a Crédito. Contas retificadoras (Depreciação Acumulada, PECLD) têm natureza invertida ao grupo onde ficam!</p>
<h4>2.2 Balanço Patrimonial e DRE</h4>
<ul><li><b>Circulante:</b> realiza/vence até o fim do exercício seguinte. <b>Não Circulante:</b> após esse prazo.</li>
<li>ANC: Realizável a Longo Prazo, Investimentos, Imobilizado e Intangível.</li></ul>
<p class="formula">Receita Bruta (−) Deduções = Receita Líquida (−) CMV/CPV/CSP = Lucro Bruto (±) Despesas/Receitas Operacionais = LAIR (−) IR/CSLL = Lucro Líquido</p>
<p class="macete">R-I-I-I: Realizável a LP • Investimentos • Imobilizado • Intangível ("RIII de alegria quando acerta o Balanço").</p>
<h4>2.3 CPC 00 — Estrutura Conceitual</h4>
<ul><li><b>Fundamentais:</b> Relevância (inclui materialidade) e Representação Fidedigna (completa, neutra, livre de erro).</li>
<li><b>De melhoria:</b> Comparabilidade, Verificabilidade, Tempestividade e Compreensibilidade.</li></ul>
<p class="macete">RE-RE / CO-VE-TE-CO.</p>
<h4>2.4 CPC 16 — Estoques e CMV</h4>
<ul><li><b>Custo:</b> preço + impostos não recuperáveis + frete e seguro pagos pelo comprador − descontos incondicionais − impostos recuperáveis.</li>
<li><b>Critérios:</b> PEPS e Média Ponderada. <b>UEPS é proibido.</b></li>
<li><b>Mensuração:</b> custo ou valor realizável líquido, <b>dos dois o menor</b>.</li></ul>
<p class="formula">CMV = Estoque Inicial + Compras Líquidas − Estoque Final</p>
<p class="macete">"EI, Comprei, Menos o que sobrou (EF)".</p>
<h4>2.5 CPC 27 e CPC 01 — Imobilizado e Impairment</h4>
<ul><li><b>Depreciação</b> (bens físicos) — terrenos não depreciam. Valor depreciável = Custo − Valor Residual.</li>
<li><b>Amortização</b> (intangíveis com vida útil definida). <b>Exaustão</b> (recursos naturais).</li>
<li><b>Impairment:</b> nenhum ativo pode ficar acima do que consegue recuperar.</li></ul>
<p class="macete">1º) Valor Recuperável = o MAIOR entre valor em uso e valor justo líquido de venda. 2º) Compare com o contábil: o ativo fica pelo MENOR. A diferença é perda.</p>
<h4>2.6 CPC 25 — Provisões e contingências</h4>
<table><tr><th>Saída de recursos</th><th>Balanço</th><th>Notas</th></tr>
<tr><td>Provável + mensurável</td><td>Reconhece provisão</td><td>Divulga</td></tr>
<tr><td>Possível</td><td>Não reconhece (passivo contingente)</td><td>Divulga</td></tr>
<tr><td>Remota</td><td>Nada</td><td>Nada</td></tr></table>
<p class="macete">3 Ps: Provável = Provisão • Possível = Papel (só nota) • Remota = Risca. Ativo contingente só entra no balanço se for praticamente certo; se provável, só nota.</p>
<h4>2.7 DFC (CPC 03) e DVA (CPC 09)</h4>
<ul><li><b>Operacionais:</b> vendas, fornecedores, salários, impostos. No indireto, parte do lucro e soma itens sem caixa (depreciação).</li>
<li><b>Investimento:</b> compra e venda de Ativo Não Circulante.</li>
<li><b>Financiamento:</b> empréstimos, aumento de capital em dinheiro, dividendos.</li>
<li><b>DVA:</b> distribui a riqueza entre Pessoal, Governo (impostos), Terceiros (juros e aluguéis) e Capital Próprio (dividendos e lucros retidos).</li></ul>
<p class="macete">O-I-F: Operacional = dia a dia • Investimento = Ativo Não Circulante • Financiamento = Passivo e PL.</p>`},

{titulo:"Bloco 3 — Contabilidade de Custos 🧁", html:`
<h4>3.1 Classificação dos gastos</h4>
<ul><li><b>Custo:</b> gasto da fábrica (matéria-prima, MOD, energia das máquinas, depreciação da fábrica).</li>
<li><b>Despesa:</b> gasto administrativo, comercial ou financeiro. Vai direto para a DRE.</li>
<li><b>Investimento:</b> gasto ativado (estoque de matéria-prima, máquina).</li>
<li><b>Perda:</b> gasto anormal e involuntário (incêndio, roubo, enchente).</li></ul>
<h4>3.2 Métodos de custeio</h4>
<table><tr><th></th><th>Absorção</th><th>Variável</th></tr>
<tr><td>Validade</td><td>Obrigatório (Lei, Fisco, CPC 16)</td><td>Só gerencial</td></tr>
<tr><td>Custos variáveis</td><td>Vão para o produto</td><td>Vão para o produto</td></tr>
<tr><td>Custos fixos</td><td>Rateados ao produto</td><td>Despesa do período</td></tr></table>
<h4>3.3 Margem de contribuição e ponto de equilíbrio</h4>
<p class="formula">MCu = Preço − (Custos variáveis + Despesas variáveis)</p>
<p class="formula">PE Contábil = Fixos ÷ MCu</p>
<p class="formula">PE Econômico = (Fixos + Lucro desejado) ÷ MCu</p>
<p class="formula">PE Financeiro = (Fixos − Depreciação) ÷ MCu</p>
<p class="macete">C-E-F: Contábil = lucro zero • Econômico = soma o lucro • Financeiro = tira a depreciação (não sai dinheiro do caixa!).</p>`},

{titulo:"Bloco 4 — Ética, Auditoria, Perícia e Pública 👑", html:`
<h4>4.1 Ética (NBC PG 01 e NBC PG 100)</h4>
<ul><li><b>5 princípios (NBC PG 100):</b> Integridade, Objetividade, Competência profissional e devido zelo, Confidencialidade e Comportamento profissional.</li>
<li><b>Penalidades éticas (NBC PG 01):</b> Advertência reservada, Censura reservada, Censura pública. Multa e suspensão são disciplinares (DL 9.295/46).</li>
<li><b>Honorários:</b> considerar relevância, vulto, complexidade, tempo. Proibido aviltar.</li></ul>
<p class="macete">A-C-C: se a FGV colocar "Multa" ou "Cassação" como penalidade ÉTICA, está ERRADO!</p>
<h4>4.2 Auditoria (NBC TA 700/705)</h4>
<table><tr><th>Situação</th><th>Relevante, NÃO generalizada</th><th>Relevante E generalizada</th></tr>
<tr><td>Há distorção (obtive evidência)</td><td>Com ressalva</td><td>Adversa</td></tr>
<tr><td>Limitação de escopo (sem evidência)</td><td>Com ressalva</td><td>Abstenção</td></tr></table>
<p>Sem distorção relevante: opinião <b>não modificada</b> (limpa).</p>
<h4>4.3 Perícia (NBC TP 01 e NBC PP 01)</h4>
<ul><li><b>Perito do juízo:</b> nomeado pelo juiz, imparcial, entrega o <b>Laudo Pericial Contábil</b>.</li>
<li><b>Assistente técnico:</b> contratado pela parte, não sujeito a impedimento/suspeição, entrega o <b>Parecer Técnico-Contábil</b>.</li></ul>
<p class="macete">J-L / P-P: Juiz recebe Laudo • Parte recebe Parecer.</p>
<h4>4.4 Contabilidade Pública (Lei 4.320/64 e MCASP)</h4>
<ul><li><b>Receita (P-L-A-R):</b> Previsão → Lançamento → Arrecadação → Recolhimento.</li>
<li><b>Despesa (F-E-L-P):</b> Fixação → Empenho → Liquidação → Pagamento.</li>
<li><b>Restos a Pagar:</b> empenhadas e não pagas até 31/12. Processados = já liquidados; Não processados = não liquidados.</li></ul>
<p class="macete">Receita pública: regime de caixa (arrecadou). Despesa: competência (empenhou). Processado = Pronto para pagar.</p>`},

{titulo:"Bloco 5 — Análise de Balanços e Direito 📊", html:`
<h4>5.1 Indicadores</h4>
<p class="formula">Liquidez Imediata = Disponibilidades ÷ PC</p>
<p class="formula">Liquidez Seca = (AC − Estoques − Despesas Antecipadas) ÷ PC</p>
<p class="formula">Liquidez Corrente = AC ÷ PC (&gt; 1 = folga no curto prazo)</p>
<p class="formula">Liquidez Geral = (AC + RLP) ÷ (PC + PNC)</p>
<p class="formula">Endividamento Geral = (PC + PNC) ÷ Ativo Total</p>
<p class="formula">ROE = Lucro Líquido ÷ PL &nbsp;•&nbsp; ROA = Lucro Líquido ÷ Ativo Total</p>
<p class="macete">A Liquidez Seca tira o que é "lento" para virar dinheiro: Estoques e Despesas Antecipadas.</p>
<h4>5.2 Direito Societário</h4>
<ul><li><b>LTDA:</b> responsabilidade restrita ao valor das quotas, mas todos respondem solidariamente pela integralização do capital.</li>
<li><b>S.A.:</b> capital em ações; responsabilidade limitada ao preço de emissão das ações subscritas.</li>
<li><b>Reserva Legal (art. 193 da Lei 6.404/76):</b> 5% do lucro líquido até 20% do capital social; pode parar se Reserva Legal + Reservas de Capital passarem de 30% do capital.</li></ul>
<p class="macete">5% – 20% – 30%.</p>`},

{titulo:"Bloco 6 — Técnica FGV e gestão do tempo ⏱", html:`
<ul><li><b>Passo 1 — Leia a última frase primeiro:</b> descubra o que a questão quer e circule NÃO, EXCETO, INCORRETA.</li>
<li><b>Passo 2 — Palavras-armadilha:</b> desconfie de "sempre", "nunca", "jamais", "exclusivamente", "em qualquer hipótese". Prefira "em regra", "quando provável", "se mensurável com confiabilidade".</li>
<li><b>Passo 3 — Espelho da norma:</b> a alternativa certa costuma repetir os termos técnicos do enunciado.</li>
<li><b>Passo 4 — As 4 horas (240 min):</b>
<br>1ª passada (90 min): teóricas rápidas (Ética, Auditoria, Perícia, CPC 00, Direito) e contas curtas.
<br>2ª passada (110 min): Contabilidade Geral longa e Custos.
<br>3ª passada (40 min): cartão-resposta com calma e eliminação nas difíceis.</li></ul>
<p class="macete">Garanta de 15 a 20 pontos seguros logo no início!</p>`}
];
