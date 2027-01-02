# Regras revisadas e o que a ficha já faz sozinha

Revisão feita pela Helena em 2026-12-25, comparando os documentos de regra da campanha (Box, pasta naruto-rpg: decisoes-do-sistema.md, personagem-senju-kenji.md, ficha-pacote-combate-payload.md, cofre-revisao-academia-primeiro-mes.md, bijuu-referencia-canon.md e o resumo do Bijū Beta) com a página "Ficha do Kenji e Cofre". Nada no Box foi alterado; este arquivo é o registro novo.

Status: **aprovada** = Victor aprovou; **em teste** = usada em cena, não fechada; **em discussão** = proposta registrada; **beta** = Bijū Beta, aguardando aprovação final; **a definir** = ninguém decidiu ainda.

---

## 1. Implementado na página (automático)

**Tabela única de fórmulas** (pedido do Victor em 31/12/2026: "SIM, FAÇA"). Aqui fica só a fórmula, nunca o número do dia: o valor de hoje do Kenji é o que a ficha mostra, porque ela calcula sozinha a partir dos atributos e das proficiências. Os outros arquivos do mestre apontam para esta tabela em vez de repetir números.

| Regra | Fórmula | Status | Onde na página |
|---|---|---|---|
| Vida máxima | 80 + 2 × Vigor + Estamina | aprovada | Ficha, barra Vida |
| Chakra máximo (reserva própria) | Tabela por faixa do atributo de Chakra (logo abaixo desta tabela) | aprovada | Ficha, barra Chakra |
| Fôlego máximo (REG-129) | 30 + 2 × Estamina + Agilidade | aprovada | Ficha, barra Fôlego |
| Rank de referência | F 1–9, E 10–19, D 20–34, C 35–49, B 50–64, A 65–79, S 80–92, S+ 93–100 | em discussão (faixas) | Carimbo de cada atributo |
| Teto genético | (3 × Genética + 100) ÷ 4 | em discussão | Marca laranja na barra do atributo |
| Ninjutsu, Genjutsu, Taijutsu, Velocidade | Fórmulas v3 (médias ponderadas dos atributos) | em discussão | Derivados, com chave para voltar ao manual |
| Desvio | (2 × Velocidade + Percepção) ÷ 3 | em discussão | Derivados e Combate |
| Bloqueio | (2 × Taijutsu + Vigor + Força) ÷ 4 | em discussão | Derivados e Combate |
| Pontos de Ação (REG-126) | 3 + piso(Velocidade ÷ 20), mínimo 3 | aprovada | Derivados e Combate |
| Iniciativa | Velocidade + Percepção ÷ 2 | em discussão | Derivados |
| Velocidade em km/h | 10 + Velocidade² ÷ 80, com comparação | em teste | Ficha, cartão de velocidade |
| Perícia | atributo base + proficiência (base de dois atributos = média deles); Liderança/Intimidação +10 pelo grupo | em teste | Tabela de perícias |
| Evolução por treino (§15) | pontos por resultado; subir custa fixo + por proficiência; atributo sobe a cada N de proficiência. **O ritmo é do Victor (01/01/2027):** o padrão é o da §15 e o que vale é o que estiver na ficha | aprovada | Perícias: Registrar treino e Ritmo da evolução |
| Ficha de NPC | Vida, Chakra, Fôlego e derivados pelas mesmas fórmulas do Kenji, a partir dos atributos do NPC; Chakra pode ser o valor da mestra (aí a tabela fica só de referência) | aprovada | NPCs: aba Ficha de cada NPC |
| Teste geral d100 | 50 + Valor − Dificuldade, entre 5 e 95 | em teste | Dados, com seletor de atributo/perícia |
| Dificuldades e modificadores | 10/20/30/40/50; ajuda +10, calma +5, pressa −10, olhos fechados −10, foco −5 | em discussão | Dados, botões |
| Margem | sucesso por 30+ limpo; falha por 30+ complicação leve | em discussão | Resultado do teste |
| Acerto | 50 + Precisão − Desvio/Bloqueio do alvo, entre 5 e 95 | aprovada | Combate, Atacar |
| Precisão (REG-128) | derivado do tipo + proficiência até +15 | aprovada | Combate |
| Dano | base × d20 ÷ 10, para baixo, mínimo 1; d20 = 20 dobra (REG-125) | aprovada | Combate e Dados |
| Dano corporal | 10 + Força ÷ 2 + Taijutsu ÷ 4; soco fraco metade | aprovada | Combate |
| Ninjutsu de dano E (REG-122) | 10 + Ninjutsu ÷ 2, bruto 18 | aprovada | Combate (trava até haver técnica de dano marcada Sabe) |
| Custo efetivo de chakra (REG-130) | **ABOLIDA** — não existe custo efetivo nem desconto; todo jutsu custa o custo bruto. | abolida | Combate, tabela de custos e cartões de jutsu |
| Segundo ataque (REG-131) | −10 de Precisão e custo × 1,5 | aprovada | Combate, contado sozinho por rodada |
| Cansaço por Fôlego (REG-132) | ≤ 50% −3; ≤ 25% −7 | aprovada | Topo (selo vermelho), Combate e Dados |
| Ferimento (REG-128) | −5 por quarto de Vida perdido, até −15 | aprovada | Topo, Combate e Dados |
| Recuperação em luta (REG-129) | +2 Fôlego por rodada; respirar +10 + Est ÷ 2; meditar +8 + Controle ÷ 4 | aprovada | Combate, Fim da rodada / ações |
| Kawarimi (REG-121) | bruto 14 + 10 por uso na luta, + 7 Fôlego; chance 50 + Vel − Precisão do atacante | aprovada | Combate (travado: Kenji não sabe) |
| Ilusão que prende (REG-133) | bruto 15, 27, 39, 51 por uso, manter 5 | aprovada | Combate (travado) |
| Escudo da Cabaça (REG-123) | absorve 15 + Ninjutsu ÷ 2; custa 8 + 3/rodada; +4 por reativação | aprovada | Combate, ação Escudo |
| Vida 0 (REG-124) | teste de Vigor 50 + Vigor − 40 (+10 com tratamento) | aprovada | Combate, lembrete |
| Relógio anti-empate (REG-128) | depois de 12 rodadas, aviso de cansaço e saída | aprovada | Combate, contador de rodadas |
| Descanso | Chakra por hora de sono = máximo ÷ 10; Vida por dia = Vigor ÷ 2 + Estamina ÷ 4 | em discussão | Combate, Descanso fora de luta |
| Dinheiro | gastar/receber com saldo e registro no Diário | fato | Cofre |
| **Chakra da Kurama (REG-148, Opção B)** | base 5.000; em repouso o selo libera 5% = 250 acessíveis (ver seção do selo) | aprovada | Aba Kurama e barra no topo |
| Transbordo | entra sozinho quando o chakra próprio acaba ou fica abaixo de 25%; paga ninjutsu e Kawarimi, não genjutsu | beta | Combate desconta da Kurama sozinho |
| Faixas por cena | porcentagem da reserva em repouso: verde até 30%, amarela 30–70% (calor e fome), vermelha acima de 70% (teste de calma); relação −3 ou menos encolhe a verde para 20%, +2 ou mais leva a verde a 45% e a amarela a 85% (§19.7; as antigas 39/91 eram da reserva de 130) | beta | Aba Kurama, gasto da cena |
| Calma | 50 + Controle + Relação × 2 − (15 + Gatilho × 10), entre 5 e 95 | beta | Aba Kurama |
| Teste de direção | 50 + Controle + Relação × 2 − dificuldade do estágio (forma de chakra 10, 1 cauda 20, 2 caudas 35, 3 caudas 50, 4+ 65) − 10 por rodada além das seguras, entre 5 e 95 ; margem: falha por 1–20 feral focado, 21–40 feral solto, 41+ ou 96–100 perdido (§19.5) | beta | Aba Kurama e Combate |
| Formas da Kurama (§19) | bônus = menor entre o bruto da forma e o teto do corpo pela idade; rodadas seguras = base + relação ± 1 + Controle; abertura na forma = reserva em repouso + 500 × caudas − 250 (máx. 5.000), enchendo 10 × (caudas + 1) por rodada; selo −1% por cauda segura, −2% em emergência ou colapso | decisão da mestra (01/01/2027) | Aba Kurama, Formas; Combate, Kurama nesta luta |
| Controle de Chakra | Sabedoria + proficiência de Controle de Chakra (é o "Controle" de todas as fórmulas) | aprovada | Perícias |
| Clones do Bunshin | máximo 1 + piso(Controle ÷ 15) | aprovada | Combate, Bunshin |
| Clones do Kage Bunshin (signature do eco do Naruto) | teto de clones simultâneos = piso(Controle ÷ 4); fatia mínima 18 de chakra | aprovada | Personas, Kage Bunshin |
| Nawanuke | chance 50 + Destreza + Controle ÷ 2 − aperto | aprovada | Combate |
| Escudo da Cabaça (absorção) | 15 + Ninjutsu ÷ 2 por ativação | aprovada | Combate |
| Precisão de arremesso | (2 × Destreza + Percepção) ÷ 3 + proficiência | aprovada | Combate |
| Precisão de lâmina na mão | (Taijutsu + Destreza) ÷ 2 + proficiência | aprovada | Combate |
| Reposição da Kurama | +3 por rodada calmo; +28 por hora descansando; +56 por hora dormindo | beta | Aba Kurama |

Observação: o "Controle de Chakra" das fórmulas é o **valor da perícia** (Sabedoria + proficiência; o valor de hoje está na ficha). (Os exemplos da antiga REG-130 — ninjutsu E pagando 13; Kawarimi 1º uso pagando 10 — não valem mais: a REG-130 foi abolida e todo jutsu custa o bruto.)

### Reserva própria de chakra por faixa do atributo de Chakra

| Faixa do atributo de Chakra | Reserva própria |
|---|---:|
| F (1–9) | ~30 |
| E (10–19) | ~120 |
| D (20–34) | ~300 |
| C (35–49) | ~550 |
| B (50–64) | ~850 |
| A (65–79) | ~1.270 |
| S (80–92) | ~1.800 |
| S+ (93–100) | ~2.300 |

Todo jutsu custa o custo bruto, sem desconto (REG-130 abolida). A reserva própria do Kenji sai desta tabela pela faixa do atributo de Chakra dele; o valor de hoje está na ficha.

## 2. Inconsistências encontradas

1. **Desconto de chakra — ABOLIDO (REG-130 abolida em 2026-12-27; não existe mais custo efetivo nem desconto). Decidido pela Helena a pedido do Victor (2026-12-25): vale Controle de Chakra = valor da perícia (era 22 naquela data), como na REG-130, com arredondamento para cima.** O pacote antigo da ficha usava 6. Simulei 20 mil lutas de Academia para cada valor (Kenji já sabendo ninjutsu E e Kawarimi, contra o Aluno Mais Velho Valentão e o Rival de Treino): a chance de vitória quase não muda (49,9% contra 48,5% no Valentão), mas com 22 o Kenji solta 5 jutsus por luta em vez de 3,8, e com a Kurama ligada ele puxa em média 42 do chakra dela em vez de 73, ficando quase sempre na faixa amarela em vez de beirar o teste de calma. Resultado: mais lances de técnica sem desequilibrar, e o segredo da Kurama continua sutil. A página já usava 22; nada mudou nela.
2. **Bloqueio.** A ficha registrava 21; a fórmula dá 21,05. A página mostra 21,1.
3. **Kawarimi.** REG-105 (custo 8) e a escada 8 → 16 → 24 da REG-121 foram substituídas pela regra vigente da REG-121 (bruto 14 + 10 por uso na luta, + 7 de Fôlego, sem desconto). A página usa só a regra nova.
4. **Genjutsu.** REG-127 está revogada; a página usa só a REG-133.
5. **Crônica antiga.** historia-minato-ate-kenji.md (parte B) ainda diz que a Kurama não está no Kenji; a decisão do Victor de 2026-12-23 superou isso.
6. **Teto genético.** As tabelas antigas de piso/teto do Kenji foram feitas com a genética anterior à v4. A página calcula o teto com a genética v4 (ex.: Inteligência 46 → teto 60).
7. **REG-011.** O texto "nenhum NPC criado" está desatualizado (a turma existe).

## 3. Lista de pendências do sistema

### Regras a decidir (Victor)
- [x] Desconto de chakra: ~~Controle 22 (decidido pela Helena a pedido do Victor, 2026-12-25)~~ — ABOLIDO com a REG-130 (2026-12-27); não existe mais desconto.
- [ ] Lutas de Academia simuladas duram cerca de 14 rodadas, acima do relógio de 12 da REG-128. Vale olhar se o dano ou a Vida precisam de ajuste.
- [ ] Aprovar ou ajustar as fórmulas v3 de Ninjutsu, Genjutsu, Taijutsu e Velocidade (a página já usa).
- [ ] Aprovar as faixas de rank F a S+.
- [ ] Aprovar piso e teto genético.
- [ ] Fórmula geral de perícia, tabela de dificuldade e modificadores.
- [x] Base das perícias com dois atributos e das que estavam "A definir" (Victor pediu à Helena, 27/12): com dois atributos, a base é a média dos dois. Persuasão = Carisma + Empatia; Culinária = Sabedoria + Destreza; Taijutsu básico = Força + Agilidade; Atletismo = Força + Estamina; Fūinjutsu básico = Inteligência + Destreza; Sobrevivência = Sabedoria + Percepção; Leitura e escrita = Inteligência. O valor de cada perícia é base + proficiência, e a ficha calcula sozinha.
- [ ] Folha na testa: dificuldade 19/29 ou 20/30.
- [ ] Custo de manutenção das técnicas sustentadas (Henge, Kakuremino, árvore, água) e unidade de tempo.
- [ ] Tabela de preços (REG-112) e mesada de 300 ryō.
- [ ] Números de cansaço de foco e de margem.
- [x] Como treino vira número na ficha: **aprovado pelo Victor em 30/12/2026** ("Fecha assim"). Regra na seção 15.
- [ ] Ações da Cabaça além do Escudo.
- [ ] Natureza secundária.
- [ ] Iniciativa, rodada de 6 segundos e velocidade em km/h.
- [ ] Recuperação por sono e descanso.
- [ ] Dano de arma e ninjutsu acima do rank E.
- [ ] Pacote de auditoria nota 7,0 (testado, não aplicado).

### Kurama (beta)
- [ ] Aprovar o Bijū Beta (REG-134 a 148) como regra.
- [ ] Integridade inicial do selo (a página usa 90; a reserva acessível é 250 pela regra nova).
- [ ] Relação inicial (assumida −2).
- [ ] Quem selou, quem sabe, tipo de selo e chave, marcas, quando ele descobre.

### Ainda manual na página
- [ ] Proficiência de ninjutsu, genjutsu e armas para a Precisão (não há perícia registrada).
- [ ] Penalidade de cansaço de foco por bloco de 30 minutos (é um botão, não conta tempo).
- [ ] Dano contínuo (veneno, sangramento, queimadura) e dano interno de chakra.
- [ ] Contador de rodadas e usos por luta não é salvo entre visitas (zera ao recarregar).
- [ ] Quanto a Kurama paga em controle fino (metade) ainda não tem ação própria.

### Página
- [ ] Publicar na Vercel quando o limite diário voltar (o zip está no Box).
- [ ] Ligar a página às artes do Kenji, se você quiser.

## 4. Ajustes do combate da Academia (propostos pela Helena, aprovados pelo Victor em 25/12/2026)

Pedido do Victor: o sistema tem que ser fiel a Naruto (o Kenji é criança, usa pouco ninjutsu e tudo bem) e gostoso de jogar, não cheio de jutsu. O que a pesquisa aponta como divertido em combate de RPG: lutas curtas e decisivas, escolhas com troca real (não só "bato de novo"), chance de acerto em torno de metade ou mais, viradas possíveis, e falha que move a história em vez de travar. Fontes: EN World (Hit Fast, Strike Hard), Engadget (o que torna o combate de RPG bom), Gnome Stew (falhar para frente).

Problema de hoje: duelo de Academia dura 11 a 12 rodadas de soco forte contra soco forte (91% das ações), quase sem escolha.

Simulação: 20 mil duelos de Academia para cada caso, só taijutsu (o Kenji não sabe jutsu), contra o Rival de Treino e o Aluno Mais Velho Valentão. Script em /home/user/sim (não guardado no projeto).

| Caso | Rodadas (Valentão) | Vitória (Valentão / Rival) | Vitórias de virada (Valentão) |
|---|---|---|---|
| Hoje, até Vida 0 | 12,1 | 48% / 87% | 34% |
| P1 duelo até metade | 5,3 | 52% / 79% | 20% |
| P1 + P2 finta | 4,9 | 53% / 80% | 20% |
| P1 + P2 + P3 vontade | 6,0 | 52% / 79% | 24% |

- **P1. Duelo de treino até metade da Vida.** Duelo da Academia termina quando um lado cai a metade da Vida, se rende ou sai do círculo; a Jun interrompe. A regra de Vida 0 fica para perigo de verdade. Fiel ao mundo (professor para a luta, ninguém apanha até desmaiar na aula) e cabe dentro das 12 rodadas da REG-128.
- **P2. Finta (1 PA, sem Fôlego).** Usa o PA que sobra depois do ataque. Chance = 50 + Destreza − Percepção do alvo (+10 se o alvo tem a fraqueza "cai em finta", como o Rival). Sucesso: +10 no ataque da rodada. Falha: −10 na sua defesa até o seu próximo turno. Na simulação ela não muda a média de vitória: é aposta de verdade, e a fraqueza do inimigo passa a valer número.
- **P3. Vontade do Fogo (aprovada em 25/12/2026, desenho do Victor).** É um ponto, como a inspiração do D&D. O mestre dá quando o Kenji age como ele é: protege alguém, cumpre uma promessa, não desiste. Guarda no máximo 1. Quando ele cairia a 0 de Vida, gasta o ponto e fica de pé com 1 de Vida, sem teste de sobrevivência. **Atualizado em 30/12/2026 (Victor, aprovado):** o ponto serve para UMA de duas coisas: levantar a 0 de Vida, ou rerolar um d100 em qualquer momento (fica o segundo resultado). **Como o ponto volta (decidido em 31/12, ver §17):** volta 1 ponto (máximo 1) quando o Kenji protege alguém ou cumpre uma promessa importante em cena sem pedir nada em troca; se isso não acontecer, volta sozinho no começo de cada mês de jogo. O Kenji gastou o dele no dia 5 (reroll do Kage Bunshin): 0/1. Como só entra a 0 de Vida, não mexe no duelo de treino (que acaba na metade).
- **P4. Falha que move (testes fora de luta, não simulado).** Falhou por até 10: você pode conseguir mesmo assim pagando um custo à sua escolha (10 de Fôlego, −5 no próximo teste por cansaço, ou uma complicação que o mestre propõe). Falha por mais que isso é falha mesmo.
- **Kunai de treino:** fica de fora até a regra de dano de arma ser aprovada (pendente acima).
- **Pouco ninjutsu é o normal:** a página já trava técnica que o Kenji não sabe; nada a mudar.

P1, P2, P3 e P4 aprovados pelo Victor em 25/12/2026 ("Assim e os outros 3") e já estão na página: caixa Vontade do Fogo na Ficha (0/1, Ganhar, Gastar, aviso a 0 de Vida), duelo até metade com ficha do oponente no Combate, finta no Atacar e escolha de custo quando um teste falha por até 10 em Dados.


## 5. Vontade por vila e organização (proposta da Helena, aprovada pelo Victor em 26/12/2026)

Pedido do Victor: todo personagem, adversário também, tem essa vontade. O efeito base é o mesmo para todos (cairia a 0 de Vida, gasta o ponto e fica de pé com 1). O nome muda com a vila ou organização onde a pessoa está hoje, e cada uma dá um bônus a mais. Aprovada pelo Victor em 26/12/2026 ("Pode colocar"). Na página: a caixa da vontade na Ficha tem a escolha de vila ou grupo (Kenji: Konoha) e muda nome e bônus; Ame, Suna, Taki, Kiri e Kumo entram sozinhos ao levantar, os outros aparecem como lembrete. No Combate, o oponente tem vila ou grupo e "tem a vontade guardada"; fora do duelo, a 0 de Vida a página o põe de pé e avisa. Raiz e Akatsuki ficam fora da lista da página, porque o Kenji não sabe que existem.

Como funciona (proposta):
- Vale a vila ou organização a que a pessoa serve agora, não a de nascença nem o clã. Um Uzumaki criado em Konoha usa a de Konoha.
- Quem está em missão de uma organização usa a dela; fora disso, a da vila.
- NPC ganha o ponto pelo mesmo critério do Kenji (agir de acordo com o que a vila dele valoriza), no máximo 1. Inimigo genérico só tem se o mestre quiser.
- Todo bônus vale uma vez, no momento em que a pessoa levanta, e acaba no fim do turno seguinte dela, para não virar vantagem longa.

| Onde | Nome | Bônus ao levantar |
|---|---|---|
| Konoha | Vontade do Fogo | +10 na próxima ação feita para proteger alguém |
| Suna | Paciência do Deserto | recupera 15 de Fôlego |
| Kiri | Sangue da Névoa | +10 no próximo ataque |
| Kumo | Orgulho do Trovão | +5 de dano no próximo golpe que acertar |
| Iwa | Coração de Pedra | +10 de defesa contra o próximo ataque |
| Ame | Chuva que Não Para | levanta com 10 de Vida em vez de 1 |
| Taki | Correnteza | recupera 10 de Chakra |
| Kusa | Raiz da Grama | +10 no próximo teste de Percepção e não é pego de surpresa até o fim da cena |
| Anbu (Konoha) | Máscara | +20 no próximo teste para fugir ou se esconder |
| Polícia Militar Uchiha | Dever da Guarda | +10 no próximo teste para segurar, prender ou desarmar |
| Raiz | Sem Nome | ignora a penalidade de ferimento até o fim do próximo turno |
| Som (Oto) | Pele Trocada | ao levantar, tira um efeito ruim (veneno, sangramento ou cansaço de foco) |
| Akatsuki (segredo do mestre) | Juramento do Anel | recupera 15 de Chakra |
| Sem vila (andarilho, bandido, desertor) | Teimosia | só o efeito base |

Atualização de 26/12: a pasta nova do Box (kenji-rpg-campanha-organizada) trouxe Akatsuki, Som e Raiz como parte do mundo, então entraram na tabela. Akatsuki continua segredo do mestre e não aparece na ficha do jogador.

Simulação (20 mil lutas por caso, script /home/user/sim/sim6.py, só taijutsu, Kenji com Vontade do Fogo, os dois com 1 ponto):

| Caso | Vitória do Kenji (Valentão / Rival) | Rodadas (Valentão) |
|---|---|---|
| Luta de perigo sem Vontade | 47,9% / 87,2% | 9,8 |
| Os dois só com o efeito base | 47,7% / 87,8% | 11,9 |
| Adversário de Suna, Kiri, Kumo, Iwa ou Raiz | 47,3% a 48,5% / 87,5% a 88,2% | 11,8 a 12,0 |
| Adversário de Ame (o mais forte) | 46,0% / 86,9% | 12,2 |
| Duelo de treino até metade | 51,4% / 78,7% | 4,7 (a Vontade não entra) |

Leitura: o efeito base alonga a luta de perigo em cerca de 2 rodadas; nenhum bônus de vila move a vitória mais que 2 pontos, e o duelo da Academia não muda porque acaba antes de alguém chegar a 0. Os bônus de Anbu, Polícia, Taki e Kusa são fora de combate direto e não foram simulados.

## 6. Sistema da Kurama (proposta da Helena, aprovada pelo Victor em 26/12/2026: "Pode colocar")

Pedido do Victor: terminar o sistema da Kurama usando só o que tem base no mangá, no anime ou em material oficial. Base: o Sistema Bijū Beta (REG-134 a 148, `sistema-bijuu-beta.md`, Opção B 130 escolhida em 23/12). O desenho já está quase todo lá; o que falta é decidir, acertar com as decisões novas e dizer de onde vem cada peça. Segredo de mestre: nada disto vai para a área do jogador além do que já está na aba Kurama.

### 6.1 O que fica, com a base oficial

| Peça do beta | Base oficial | Proposta |
|---|---|---|
| Reserva calma 250 que transborda sem ele saber | Naruto usa o chakra da raposa sem saber na luta com o Haku (mangá, arco da Terra das Ondas) | Fica como está (já na ficha) |
| Cura (fora de luta: Vida em dobro e machucado leve some em horas; em luta: só quando o chakra dela vaza, gatilho 3+, com o risco do vazamento, +1 Vida/rodada vazando) | Jinchūriki da Kurama sara rápido (mangá, várias lutas do Naruto; página Version 1 cita a forma inicial) | Trocada em 31/12 pela cura de 6.5 (Victor: "Troca pela nova"), no lugar da regeneração antiga de 1%/h acordado e 3%/h dormindo; na ficha: descanso em dobro e +1/rodada no manto |
| Sentir emoção negativa (instinto aos 6, teste 50 + Empatia − 30/45) | A Kurama sente ódio e malícia; Naruto ganha isso com o chakra dela (mangá, arco da guerra) | Fica |
| Gatilho 0-5 e teste de calma | O manto vem com raiva crescente e selo fraco (página Version 1) | Fica (já na ficha) |
| Relação −5 a +5, mudando só por marco de história | Kurama começa hostil e vira parceira só depois de laço real (mangá cap. 616-617 e arco da guerra) | Fica, começa em −2 (pendência sua) |
| Estágios: forma inicial (olhos, unhas, caninos, marcas mais grossas), manto de 1 a 3 caudas, 4+ caudas queimando a pele | Mangá: forma inicial e manto (cap. 232 e 293); 4 caudas queima o hospedeiro (arco do Orochimaru na ponte do Céu e da Terra, cap. 293-297) | Fica |
| Manto: braços de chakra, rugido, proteção, quem toca se queima | Página Version 1 (mangá) | Fica como efeito de cena |
| Contenção: correntes Uzumaki, Mokuton, selo de supressão | Kushina prende a Kurama com correntes (cap. 501); Yamato suprime com Mokuton (arco da ponte do Céu e da Terra); Jiraiya usa selo de supressão (flashback do treino com o Jiraiya, mesmo arco) | Fica como lista de selos de contenção (§13 do beta) |
| Modo Kurama só com parceria | Mangá cap. 616-617 | Fica como horizonte distante |

### 6.2 O que muda para acertar com as suas decisões

1. **Marcas nas bochechas:** o beta dizia "sem marca permanente". Agora as marcas existem desde sempre (sua decisão de 26/12); vazamento e manto só as deixam mais grossas, como no mangá.
2. **Olhos:** no cânone ficam vermelhos de fenda. Para o Kenji vale a sua decisão: olhos dourados quando ele acessa a Kurama. Isso é criação sua, não do cânone, e fica no segredo de mestre.
3. **Visual do manto:** o beta falava em orelhas de raposa; a sua arte do Kenji é sem orelhas. Vale a arte.
4. **Golpe dentro do manto:** a simulação mostrou que, pagando 8 de Fôlego por rodada mais 9 por soco forte, a 1 cauda fazia o Kenji perder mais (vitória contra o Valentão caía de 47% para 32%). Proposta: dentro do manto o ataque é garra de chakra, paga pelo manto, sem Fôlego. Com isso a 1 cauda vira emergência que ajuda pouco (47% para 51%) e cobra no risco, no segredo e na exaustão depois. Base: no cânone o manto é que dá força e alcance, não o fôlego da criança.
5. **Aos 6 anos continua igual:** nada voluntário; vazamento só com gatilho 3+; 1 cauda só em emergência (teste de direção pela fórmula da §1; o valor de hoje está na aba Kurama da ficha); 2 caudas só como colapso; 3+ não acontece.

### 6.3 O que continua sendo só seu (sem base oficial para decidir por você)

- ~~Tipo de selo, chave e integridade inicial~~ Definido em 26/12 (o Victor deixou a Helena inventar). Integridade inicial 90% (reserva acessível 250). Criação da campanha; o resto é segredo e fica só no caderno, seção 9.
- ~~Relação inicial~~ Definida em 26/12 (o Victor deixou a Helena decidir): −2, desconfiança. Criação da campanha; os motivos ficam só no caderno, seção 9.
- O "Ketsugan do Eco Futuro": é criação da campanha, não existe no cânone. Não montei regra para ele.
- Se a Kurama pode mentir sobre o que sente quando a relação é ruim (tom).

### 6.4 O que entrou na ficha (26/12)

Na aba Kurama: medidor de gatilho com o efeito de cada nível, botão de teste de direção, escolha de estágio (forma inicial ou 1 cauda, dentro do teto de 6 anos: +5 acerto, +4 defesa, +2 dano, reduz 2 de cada golpe, +1 Vida por rodada, 3 rodadas seguras, depois exaustão −3 por 2 rodadas) aplicada sozinha no Combate, e teste de sentir emoção.

Feito em 26/12: integridade 90 (reserva acessível 250); medidor de gatilho de 0 a 5 com o efeito de cada nível; teste de direção com os modificadores do beta; teste de sentir emoção (50 + Empatia − 30 ou 45, −10 em vazamento, −10 com relação +1); no Combate, cartão "Kurama nesta luta": vazamento (gatilho 3+) e 1 cauda (gatilho 4+), teste de direção automático ao sair, custos por rodada (1 cauda: 8 de Fôlego, 3 de Vida da 2ª rodada, +1 de regeneração; passou do seguro: Fôlego dobra, Vida +50%, selo −1%, direção +10), garra de chakra sem Fôlego no manto, redução de dano no campo "Golpe recebido" (nunca mais que metade do golpe) e exaustão −3 por 2 rodadas quando a 1 cauda cai. O tipo de selo e a relação ficam fora da página, só no caderno.

**Atualizado em 01/01/2027:** a escada completa de formas (transbordo calmo, forma de chakra, 1 a 3 caudas, 4+ e o horizonte dourado), com ativação, bônus, penalidades e direção por margem, está na §19 e na aba Kurama.

### 6.5 Cura da Kurama (aprovada pelo Victor em 30/12/2026, "Fecha assim")
- Fora de luta: o Kenji recupera Vida em dobro, e machucado leve some em horas.
- Em luta: ela não cura sozinha. Só cura quando o chakra dela vaza (gatilho 3 ou mais), com o risco do vazamento.
- Na ficha pública: o "1 dia de descanso" dá o dobro da Vida, com o texto da regra na aba Kurama.
- Substitui a regeneração antiga da tabela 6.1 (1%/h acordado, 3%/h dormindo): Victor, 31/12/2026, "Troca pela nova".

## 7. Clãs e kekkei genkai só com base oficial (proposta da Helena, aprovada pelo Victor em 26/12/2026: "Pode colocar")

Pedido do Victor: bônus próprios de cada clã nas habilidades especiais e kekkei genkai únicas, sem inventar, só com o que aparece no mangá, no anime ou em material oficial. Ponto de partida: `clas-e-kekkei-revisao-v4.md` (proposta de 23/12, ainda não aprovada). A genética v4 e a REG-101/102 (gene secreto, média de clãs) seguem como estão. Os números dos bônus são conversão para o sistema da campanha; o que precisa de base oficial é a habilidade em si.

### 7.1 O que sai da v4 por não ter base oficial

Todos os "adicionais raros de campanha": sombra sólida (Nara), metabolismo de chakra (Akimichi), telepatia natural (Yamanaka), sentidos bestiais permanentes (Inuzuka), simbiose perfeita (Aburame), chakra de cinzas (Sarutobi), lâminas de vácuo (Shimura), chakra branco hereditário (Hatake), magnetismo de armas (Fūma), visão do núcleo (Hyūga), sensorial Uzumaki como gene de clã, regeneração de linhagem Senju. Também saem os traços "menores" inventados: olho que lê sem Sharingan (Uchiha), etiqueta Hyūga, paladar Akimichi, linguagem das flores Yamanaka, Vontade do Fogo do clã Sarutobi (o nome agora é do recurso aprovado) e mão de professor.

### 7.2 O que fica, clã por clã

| Clã | Especial com base oficial | Fonte | Regra proposta |
|---|---|---|---|
| Uzumaki | Força vital enorme e vida longa | Mangá cap. 500 (Kushina sobrevive à extração por ser Uzumaki) | Reserva Transbordante e vitalidade da v4 ficam |
| Uzumaki | Chakra especial, próprio para conter bijū | Mangá cap. 499-501 | Selo feito por Uzumaki dura mais (v4) |
| Uzumaki | Correntes Adamantinas | Mangá cap. 498, 501-504; Jin no Sho p. 253 (a Karin só desperta um vislumbre) | Linhagem rara, como na v4; prende e segura bijū |
| Uzumaki | Mestres de fūinjutsu | Mangá cap. 500 | Afinidade de selamento (v4) |
| Senju | Descendem do Ashura, força vital e chakra herdados | Mangá, revelação do Hagoromo na guerra; página do clã | Corpo do Ashura (v4) fica |
| Senju | "Clã das mil habilidades": dominavam ninjutsu, genjutsu e taijutsu | Nome do clã; Sha no Sho | Mil habilidades (v4) fica |
| Senju | Mokuton | Só o Hashirama (e quem recebeu células dele) | Ramo 1-2, como na v4 |
| Uchiha | Sharingan (1 a 3 tomoe, Mangekyō por trauma) | Mangá, vários arcos; despertar por emoção forte | Fica como na v4 |
| Uchiha | Tradição do Katon (Gōkakyū como rito de passagem) | Mangá, flashback do Sasuke com o pai | Afinidade Fogo (v4) |
| Hyūga | Byakugan: visão quase 360°, enxerga chakra, tenketsu e através de Henge e clone | Mangá, arco do exame chūnin | Desperta cedo, com treino |
| Hyūga | Jūken: golpe de palma que fere por dentro, ignora a defesa por bloqueio | Mangá, exame chūnin (Neji × Hinata) | Simulado abaixo |
| Hyūga | Selo do Pássaro Engaiolado na família secundária | Mangá, exame chūnin (Neji × Naruto) | Custo social (v4) |
| Nara | Kagemane (sombra) é hiden, não kekkei | Mangá; databook | Fica como hiden |
| Nara | Inteligência alta e medicina dos cervos | Mangá (Shikamaru, Shikaku); databook | Mente de tabuleiro fica |
| Akimichi | Baika é hiden ligado a calorias; pílulas | Mangá, exame chūnin e resgate do Sasuke | Corpo-reserva fica |
| Yamanaka | Shintenshin é hiden; mente e sensorial | Mangá; Shippuden (Inoichi, divisão sensorial) | Leitura de pessoas fica |
| Inuzuka | Ninken desde criança, faro e Gatsūga | Mangá (Kiba e Akamaru na Academia) | Sentidos de rastreador e o cão como parceiro |
| Aburame | Kikaichū no corpo desde o nascimento | Mangá; databook | Corpo-ninho fica |
| Kurama (clã) | Kekkei genkai de genjutsu que faz o corpo crer no que vê; aparece a cada poucas gerações; segunda personalidade | Anime (arco da Yakumo); página do clã diz que é exclusivo do anime | Fica como na v4, marcado "anime" |
| Fūma | Clã de arremesso e armas | Anime (arco filler dos Fūma) | Mão de arremesso fica, marcado "anime" |
| Hatake | Sem kekkei; o Sabre de Chakra Branco é uma arma do Sakumo | Mangá | Só a afinidade da v4; sem traço de sangue |
| Sarutobi, Shimura, Haruno | Sem traço de clã no cânone | — | Lacuna: só genética, sem bônus de sangue |

### 7.3 Entre clãs (interações com base oficial)

- **Byakugan × finta, Henge e clone:** quem tem Byakugan ativo vê através. Finta contra ele tem −25.
- **Sharingan × genjutsu e taijutsu:** com Sharingan ativo, vê através de genjutsu comum e lê movimento: Desvio +5, +10 ou +15 por tomoe contra o alvo lido (Sharingan v3, aprovado em 27/12, `dojutsu/sharingan-v3.md`).
- **Ino-Shika-Chō (Yamanaka, Nara, Akimichi juntos):** formação canônica de três clãs. Proposta: +5 em ações coordenadas quando os três agem juntos.
- **Uzumaki e Senju:** clãs parentes (mangá cap. 500). Sangue misto soma os dois traços maiores, diluídos pela média de genética (REG-102), como a v4 já faz.
- **Contenção de bijū:** correntes Uzumaki e Mokuton seguram chakra de bijū (arco da ponte do Céu e da Terra; cap. 501). O Sharingan controla bijū (Madara, mangá).

### 7.4 Kekkei genkai do mundo que os adversários da campanha usam

Hyōton do clã Yuki (Yuki Shimo), Shikotsumyaku do clã Kaguya (Kaguya Ran), corpo de água do clã Hōzuki (Hōzuki Suiren), Ketsuryūgan do clã Chinoike (anime, Chinoike Akane), Yōton e Futton (Mei), Yōton (Kurotsuchi), Bakuton (Deidara), Ranton (Darui), Jinton (Ōnoki), Shakuton (Pakura). Todos existem no cânone; a regra de cada um fica para quando o adversário entrar em cena.

### 7.5 Simulação (20 mil duelos por caso, /home/user/sim/sim8.py)

| Caso | Vitória do Kenji (Rival / Valentão) |
|---|---|
| Duelo contra oponente sem clã | 80% / 52% |
| Oponente Hyūga (Jūken ignora Bloqueio, Byakugan corta a finta) | 74% / 45% |
| Oponente Inuzuka com filhote (ataque extra fraco) | 72% / 44% |
| Luta de perigo sem Kurama | 86% / 47% |
| Luta de perigo, Kenji em 1 cauda (garra paga pelo manto) | 88% / 51% |

Leitura: especial de clã muda a vitória em 6 a 8 pontos, sem decidir a luta sozinho. Uchiha sem Sharingan não muda nada no duelo de 6 anos, e é o normal: no cânone quase ninguém desperta tão cedo.

### 7.6 O que é decisão sua

- Clãs inventados da turma (Asagiri, Ishigami, Shirakawa, Tsukigane, Himuro, Kohaku): são criação da campanha, não do cânone. Ficam, saem ou ficam sem kekkei?
- Dois dōjutsu no mesmo corpo (pendência da v4).
- O que entra na ficha do Kenji: só os traços revelados (vitalidade, reserva, mil habilidades). Gene secreto continua no caderno.

### 7.7 O que entrou na ficha (26/12)

- Ficha, Resumo, cartão Linhagem: Reserva transbordante — reserva própria pela tabela por faixa do atributo de Chakra (tabela da §1); vitalidade Uzumaki e corpo do Ashura somados no descanso de 1 dia (Vigor ÷ 2 + Estamina ÷ 4 + Vigor ÷ 6 + (Vigor + Estamina) ÷ 12 = 27,8); cansaço mais tarde se comeu e dormiu bem (−3 abaixo de 25% e −7 abaixo de 10% de Fôlego; o "10%" é a leitura da Helena para "um estágio mais tarde"); Mil habilidades como texto.
- Combate: campo Clã do oponente com o efeito oficial de cada clã; Hyūga com Byakugan corta a finta em −25 sozinho. Bônus de defesa do Sharingan por tomoe: Sharingan v3 (aprovado em 27/12), Desvio +5/+10/+15.
- Cofre, Mundo e ganchos: lista dos clãs de Konoha só com o que é oficial.
- Continuam decisão do Victor: clãs inventados da turma e dois dōjutsu no mesmo corpo.

## 8. Calendário do mundo (pedido do Victor em 26/12/2026)

O Cofre tem a parte Calendário, com o dia atual marcado, botão de avançar um dia e lista dos próximos eventos. O dia atual fica salvo no documento estado (campo hoje). O ano da Academia começa em abril; o Ano 1 usa os dias da semana de abril de 2029 a março de 2030 só para o calendário ter segunda a domingo.

| Data | Evento | Origem |
|---|---|---|
| 2 abr | Primeiro dia de Academia, cerimônia de entrada | campanha |
| 1 a 10 abr | Hanami | campanha |
| abril, semanas 1 a 4 | Plano do primeiro mês (caderno, seção de progressão) | campanha |
| 5 mai | Festival das Crianças (folga) | campanha |
| 2 jul | Exame chūnin em Konoha, prova escrita | cânone: duas vezes por ano, vilas se revezam (mangá cap. 39); sede e data da campanha |
| 3 a 7 jul | Floresta da Morte, cinco dias | cânone |
| 7 jul | Tanabata | campanha |
| 8 jul | Preliminares | cânone |
| 21 jul a 31 ago | Férias de verão | campanha |
| 8 ago | Finais na arena, cerca de um mês depois, abertas ao público | cânone |
| 13 a 15 ago | Festival de Verão de Konoha | campanha |
| 13 out | Aniversário do Kenji (7 anos) | campanha |
| 21 out | Gincana Esportiva de Konoha | oficial (OVA "Konoha no Sato no Dai Undōkai"); data da campanha |
| 25 dez a 7 jan | Férias de inverno | campanha |
| 1 a 3 jan | Ano-novo | campanha |
| 12 jan | Exame chūnin do inverno em Suna (só notícias) | cânone (dois por ano); sede da campanha |
| 3 fev | Setsubun | campanha |
| 18 mar | Exame de formatura da Academia (último ano) | campanha |
| 21 mar a 1 abr | Férias de primavera | campanha |
| Aniversários | Kurenai 11 jun, Tsunade 2 ago, Kakashi 15 set, Jiraiya 11 nov, Guy 1 jan, Minato 25 jan, Hiruzen 8 fev | databook |

Datas que dependem de segredos ficam só no caderno de mestre (seção 9).

## 9. Armas ninja (proposta da Helena, aprovada pelo Victor em 26/12/2026: "Pode colocar", com o duelo da Jun só de taijutsu)

Pedido do Victor: "Monta as armas", só com o que é oficial. As armas abaixo aparecem no mangá ou no anime; os números são conversão para o sistema da campanha. Preços não têm base oficial (o cânone só dá recompensas e pagamento de missão, e 1 ryō ≈ 10 ienes vem do Hyō no Sho), então são criação da campanha. O Kenji continua começando sem armas.

### 9.1 Perícia de armas e Precisão

- **Perícia nova: Armas ninja** (arremesso e lâminas), base Destreza. A proficiência soma na Precisão de arma até +15, como o Taijutsu básico. O Kenji começa com 0; a Academia treina mira nas semanas 2 e 3.
- **Precisão de arremesso** = (2 × Destreza + Percepção) ÷ 3 + proficiência (valor de hoje na ficha).
- **Precisão de lâmina na mão** = (Taijutsu + Destreza) ÷ 2 + proficiência (valor de hoje na ficha; o soco dele sai maior porque já tem proficiência em Taijutsu básico).
- **Alcance do arremesso:** até 5 m sem penalidade; 6 a 15 m, −10; 16 a 25 m, −20 e só com proficiência 10 ou mais.
- **Pontos de ação:** arremesso ou golpe de arma custa 2 (regra já registrada). Pegar arma da bolsa ou do chão, 1.

### 9.2 Tabela de armas

| Arma | Base oficial | Precisão | Dano base | Fôlego | Efeito | Preço (campanha) |
|---|---|---|---|---|---|---|
| Kunai na mão | Mangá e anime, arma padrão de todo ninja | lâmina | Dano corporal + 4 | 9 | d20 15+: sangramento 2 por rodada, 3 rodadas | 100 |
| Kunai, golpe leve | idem | lâmina | Dano corporal ÷ 2 + 4 | 0 | sem sangramento | — |
| Kunai arremessada | idem | arremesso | 8 + Destreza ÷ 4 | 2 | fica no alvo; recuperar custa 1 PA | — |
| Shuriken | Mangá e anime; treino de alvo na Academia | arremesso | 5 + Destreza ÷ 5 | 2 | dois na mesma ação, o segundo com −10; três ou mais só com proficiência 10 | 150 o jogo de 5 |
| Fūma shuriken | Mangá, Sasuke na Terra das Ondas | arremesso | 14 + (Força + Destreza) ÷ 4 | 6 | Força abaixo de 25: −15 | 1.200 |
| Senbon | Mangá, Haku e Genma | arremesso | 3 + Destreza ÷ 10 | 1 | até três de uma vez; pode levar veneno ou remédio; acerto em ponto vital (d20 18+ e proficiência 10+) trava um braço ou perna por 1 rodada | 80 os 10 |
| Makibishi | Aparece pouco: Kakashi na novelização do prólogo e nos jogos | — | 3 | — | 1 PA espalha num quadrado de 2 m; quem passa correndo testa 50 + Percepção − 25 ou pisa: 3 de dano e anda só metade; andando devagar não pisa | 100 o saquinho |
| Papel-bomba | Mangá e anime, por toda parte | arremesso (preso na kunai) | 20 em 3 m, rola d20 para cada um | 2 | prender na kunai, 1 PA; sair do raio: 50 + Velocidade − 30; acerta aliado também | 400, só para ninja registrado |
| Fio de aço | Mangá, Sasuke contra o Orochimaru na Floresta da Morte | Destreza + proficiência | — | 2 | prender: 50 + Destreza + proficiência − Agilidade do alvo; preso tem −10 e não anda até se soltar (2 PA, 50 + Força − Destreza de quem prendeu); armadilha fora de luta | 120 os 10 m |
| Bomba de fumaça | Mangá e anime | — | — | — | 1 PA; nuvem de 5 m por 2 rodadas: arremesso −20 para os dois lados, Fuga +20 | 150 |
| Tantō | Mangá: Kakashi e a Anbu | lâmina | Dano corporal + 7 | 11 | sangramento como a kunai; proficiência abaixo de 5: −10 | 2.500 |

### 9.3 Versões de treino da Academia

- **Kunai de treino** (sem fio, mesmo peso): na mão, Dano corporal ÷ 2 + 2, sem Fôlego e sem sangramento; arremessada, metade do dano da kunai.
- **Shuriken de treino** (madeira): metade do dano, sem sangramento.
- A Academia empresta os de treino e os alvos de madeira; um jogo próprio (2 kunai e 5 shuriken de treino) custa 120.
- Proposta (criação da campanha): no duelo de treino da Jun vale só taijutsu; arma de treino é para alvo e exercício. Lâmina de verdade só com instrutor do lado.

### 9.4 Simulação (20 mil lutas por caso, /home/user/sim/sim10.py)

| Caso | Kenji vence (Rival / Valentão) |
|---|---|
| Duelo só no soco (hoje) | 80% / 52% |
| Duelo com kunai de treino na mão | 47% / 17% |
| Duelo com 2 shuriken de treino na abertura, depois soco | 82% / 55% |
| Perigo só no soco | 87% / 47% |
| Perigo com kunai de verdade, Armas 0 | 87% / 51% |
| Perigo com kunai de verdade, Armas 5 | 91% / 60% |
| Perigo com tantō, Armas 5 | 92% / 62% |
| Perigo com 2 kunai ou 2 shuriken na abertura, depois soco | 88 a 89% / 50 a 52% |
| Perigo, oponente com kunai de verdade e o Kenji no soco | 75% / 35% |

Leitura: a kunai de verdade vale mais que o punho e melhora com treino (+4 a +13 pontos), sem decidir a luta sozinha. Um inimigo armado assusta de verdade (o Valentão sobe de 53% para 65% contra o Kenji). Arma de treino na mão é pior que o soco, o que combina com duelo só de taijutsu. Na primeira tentativa a kunai tinha dano fixo e ficava mais fraca que o soco forte de 6 anos; por isso a lâmina soma no dano do corpo.

### 9.5 O que entrou na ficha (26/12)

Perícia Armas ninja (Destreza, proficiência 0); no Combate, kunai na mão, golpe leve, kunai arremessada, shuriken, fūma shuriken, senbon e tantō, com distância, sangramento do oponente no fim da rodada e versão de treino (caixa "Arma de treino emprestada pela Academia"); bomba de fumaça, makibishi, fio de aço e papel-bomba em Outras ações. Uma arma só destrava se estiver nos Itens do Cofre (ou for de treino), e no duelo da Jun tudo fica travado. Tabela de preços no Cofre, em Bolsa e itens.

### 9.6 O que continua sendo decisão sua

- Os preços (todos da campanha) e a mesada de 300 ryō.
- Se o duelo da Jun é só taijutsu.
- O que o Kenji ganha ou compra, e quando.

## 10. Técnicas de rank E e manutenção (proposta da Helena, aprovada pelo Victor em 26/12/2026: "Pode, com jutsus")

Pedido do Victor: "Monta a lista", só com o que é oficial. O que achei nas fontes: rank E é a classificação usada só para técnicas de aluno da Academia (página E-rank da Narutopedia). Consegui confirmar o rank E de Bunshin, Henge e Kawarimi. As outras técnicas existem no cânone, mas não consegui ler o rank delas numa fonte oficial; ficam marcadas assim. Os custos são da campanha (os que já estavam em teste no caderno). O Kenji continua sem saber nenhuma técnica.

### 10.1 Achado importante

No cânone não existe técnica de ataque de rank E: rank E é treino e utilidade de Academia. A regra genérica "ninjutsu de dano rank E" (10 + Ninjutsu ÷ 2, bruto 18) é criação da campanha. Proposta: manter como regra de reserva, marcada assim, e o primeiro jutsu de dano de verdade vir do rank D em diante, quando entrar.

### 10.2 Lista

Custo bruto, sem desconto (REG-130 abolida). PA de jutsu: 2.

| Técnica | Rank e fonte | Custo bruto | Efeito proposto |
|---|---|---|---|
| Bunshin (clone ilusório) | E confirmado; mangá desde o começo, exame de formatura da Academia; selos Carneiro, Cobra e Tigre | 4 + 2 por clone a mais (1 clone: 4) | Clones sem corpo, sem sombra e sem pegada; somem ao toque. Máximo de clones: 1 + Controle ÷ 15 (Kenji 2; o exame de formatura pede 3, então Controle 30). Quem ataca o Kenji escolhe um alvo: 50 + Percepção − 20 vê através; Byakugan e Sharingan sempre veem. Errou o alvo, o clone some. |
| Henge (transformação) | E confirmado; mangá desde o começo | 8 | Vira outra pessoa ou objeto de tamanho parecido; não ganha força nem técnica. Quem conhece bem o original testa 50 + Percepção − 30 para notar. Levou dano ou susto: 50 + Controle − dano para não desfazer. Byakugan vê através. |
| Kawarimi (substituição) | E confirmado; mangá e anime | já aprovado: 14 + 10 por uso na luta, + 7 de Fôlego | Como está (REG-121; REG-130 abolida, sem desconto). Só funciona contra golpe que ia ferir (cânone). |
| Nawanuke (escapar de cordas) | Existe no cânone; rank não confirmado na fonte que consegui ler | 2 | Solta de corda comum: 50 + Destreza + Controle ÷ 2 − aperto (nó comum 20, nó ninja 40). Fio de aço: −20. |
| Kai (quebrar genjutsu) | Mangá e anime; sem rank oficial que eu tenha achado | 3, 1 PA | Quebra genjutsu comum em si mesmo; para quebrar no outro, encostar e pagar o dobro. Hoje a REG-133 cobra só 1 PA; o custo de 3 é proposta. |
| Kakuremino (manto de camuflagem) | Base: Rin no Sho (databook de Boruto), Konohamaru na Academia; rank não confirmado | 4 | Pano com a cor do lugar. Parado: quem procura testa 50 + Percepção − (Destreza + proficiência de Armas ninja); andando, −20 no esconderijo. Padrão errado no pano (como o do Konohamaru) dá +20 para quem procura. |
| Subir em árvore | Treino de controle do mangá (Terra das Ondas); não é técnica com rank | 4 para começar | Prender o chakra nos pés. Na Academia é exercício. |
| Andar sobre a água | Treino de controle do mangá; não é técnica com rank | 5 para começar | Igual, mais difícil. Cair na água acaba com a técnica. |
| Sennen Goroshi (mil anos de dor) | Mangá, Kakashi no teste dos sinos; rank não confirmado; é piada | sem chakra, 2 PA | Opcional: só pelas costas de um alvo distraído. 1 de dano, o alvo pula e perde 1 PA na rodada seguinte. Fica a seu critério se existe na turma. |

Fora da lista: Shunshin é rank D, e Sexy no Jutsu foi criada pelo Naruto, que não existe neste mundo.

### 10.3 Manutenção das técnicas que duram (pendente desde o começo)

- Em luta, a técnica sustentada paga 1/4 do custo bruto de ativação por rodada, no mínimo 1, sem desconto.
- Fora de luta, a mesma quantia por minuto.
- Kenji hoje: Bunshin 1 por rodada para todos os clones, Henge 2, Kakuremino 1, subir em árvore 1, andar sobre a água 2.
- Exemplo: um Henge de 10 minutos fora de luta custa 8 + 10 × 2 = 28 de Chakra, dos 300 dele.
- Kakuremino parado não gasta manutenção; o custo vem quando ele se mexe.

### 10.4 Simulação (20 mil lutas, /home/user/sim/sim11.py)

| Caso | Kenji vence (Rival / Valentão) |
|---|---|
| Só no soco | 80% / 53% |
| Bunshin com 2 clones na primeira rodada | 86% / 62% |
| Bunshin com 3 clones (se pudesse) | 90% / 71% |
| Bunshin com 3 clones contra Byakugan | 72% / 43% |
| Perigo, Bunshin com 2 clones | 93% / 60% |

Leitura: o Bunshin ajuda bem (+6 a +14 pontos), por isso o limite de clones depende do Controle e o oponente tem chance de ver através. Contra Byakugan, gastar a rodada fazendo clone atrapalha.

### 10.5 Decidido e posto na ficha (26/12)

O duelo da Jun aceita ninjutsu de Academia (Bunshin, Henge, Kawarimi e afins); armas continuam travadas no duelo. No Combate entraram Bunshin (com o botão "Oponente ataca" que decide se ele vê através), Henge, Kai, Nawanuke, Kakuremino, Sennen Goroshi e "Soltar as técnicas"; a manutenção é cobrada no fim da rodada. Cada técnica só destrava quando estiver como "Sabe" em Jutsus. A lista de Jutsus ganhou Kai e Sennen Goroshi e marca a fonte de cada uma.

### 10.6 O que continua sendo decisão sua

- Os custos (todos da campanha).
- Se o Sennen Goroshi existe na turma.

## 13. O selo do Kenji

**Nome: Oito Trigramas da Raiz.** As duas descrições que existiam (o nome no caderno e as quatro camadas aqui) são o mesmo selo, visto de dois jeitos: o Oito Trigramas da Raiz é o selo, e as quatro camadas são as partes dele (Victor, 31/12/2026: "Sim"). Feito por Danzō Shimura e Orochimaru; a história completa, a chave e quem reconheceria estão no caderno, seção 9, "O selo do Kenji: Oito Trigramas da Raiz".

1. **A Jaula:** a cópia imperfeita do Hakke (Oito Trigramas), em fūinjutsu Uzumaki roubado dos arquivos de Konoha e reescrito para não parecer Uzumaki. Segura a Kurama inteira (Yin e Yang) e deixa a fresta larga de propósito, por isso vaza mais que o normal (vazamento sob gatilho × 0,6 em vez de × 0,5).
2. **A Mordaça:** abafa a assinatura de chakra da Kurama para fora (é por isso que ele passa por uma criança de chakra apenas incomum, e por isso ainda não o acharam); também abafa o acesso dele para dentro. Por cima dela vai a camada de ocultação: o selo só aparece na barriga quando ele molda muito chakra ou vaza.
3. **A Coleira:** a chave externa do Danzō, que é o contra-selo (exige o chakra do Danzō passando pelo braço com células do Hashirama; o Orochimaru guarda a fórmula). Ele pode apertar o selo (suprimir vazamento, apagar o hospedeiro: a trava de supressão leva a reserva calma a 0 e o olho não acende, mas o Kenji fica febril e fraco) ou afrouxar (liberar poder como arma).
4. **A Âncora:** o "dedo de Orochimaru": o fio de raiz, uma linha de chakra de célula do Hashirama posta por ele, com um fragmento do chakra do próprio Orochimaru tecido na matriz, no estilo do Selo Amaldiçoado, para observar o vaso e, um dia, reivindicá-lo. O fio de raiz briga com o chakra Senju do Kenji e seca sem manutenção.

**Números:** base dela 5.000 (+ camadas). Integridade inicial 90%. Em repouso, o selo libera 5%: 250 acessíveis. A abertura cresce quando a reserva própria dele muda de faixa: D 250 · C 500 · B 750 · A 1.000 · S 1.250 · S+ 1.500. Transbordo involuntário: 1 cauda = abertura de 10% (500); 2 caudas = 20% (1.000); cada evento de cauda cobra integridade, e cada rodada de manto além da segura tira 1%. Sem manutenção, o fio de raiz seca: −1% por ano (no aniversário do Kenji). Quem tentar refazer o selo à força faz o fio de raiz apertar: dor forte, desmaio, integridade −5%. Integridade abaixo de 50 quebra a Mordaça: a assinatura dela vaza e caçadores de bijū passam a poder farejá-lo.

## 14. Promoção de posto

- **Chūnin:** um derivado de combate em C (35+), nenhum abaixo de D (20+), 1 jutsu rank C dominado, 8+ missões com 1 de rank C, e passar no Exame Chūnin (ou promoção de guerra).
- **Jōnin (nomeação do Hokage):** dois derivados de combate em B (50+), o terceiro em C (35+), atributo de Chakra em B (50+), duas naturezas dominadas com 1 jutsu rank B em cada, 10+ missões A, indicação de 2 jōnin, idade prática ~16.
- **Tokubetsu Jōnin:** uma especialidade em A (65+).
- **ANBU:** seleção do Hokage: mínimo chūnin, especialidade em A (65+), discrição comprovada em missões B+.
- **Sannin não é posto:** é o título único de Jiraiya, Tsunade e Orochimaru, dado por Hanzō.

## 15. Evolução por treino (proposta da Helena, aprovada pelo Victor em 30/12/2026: "Fecha assim")

Pedido: fechar a pendência "como treino vira número na ficha". Treino de verdade vira pontos de progresso, e os pontos sobem a proficiência da perícia.

### 15.1 Dia jogado em cena
- Cada perícia ganha progresso **1 vez por dia**, numa cena de treino de verdade.
- Falha: 1. Falha que move: 2. Sucesso: 2. Sucesso limpo: 3.
- Aprender algo novo em cena (alguém ensina um jeito, ou ele descobre sozinho): mais 3.

### 15.2 Salto de tempo (um mês, por exemplo)
- No começo do salto o Victor escolhe no que o Kenji focou: 1 perícia principal e 1 secundária.
- Rola um d100 para cada uma, com os bônus de sempre (a dica do Menma de não forçar inclusive). O resultado vale pelo período inteiro.
- Principal: falha 25, falha que move 30, sucesso 40, sucesso limpo 50. Secundária: metade disso. (Valores novos aprovados pelo Victor em 30/12/2026, "Fecha assim"; substituem 10/14/18/24.)
- Aprendeu algo novo no período (a Jun ensinou um jeito, um treino com o Renji): mais 3, como na cena.
- A mestre narra o período resumido em poucas linhas (o que ele treinou, com quem e o que mudou). Se cair algo importante no meio, para e joga o dia.
- Com os valores de 10/14/18/24 o mês valia um pouco menos do que jogar todos os dias; com os novos, o mês rende mais e o tempo pode passar de mês em mês (pedido do Victor).

### 15.2b Marco de treino (aprovado pelo Victor em 30/12/2026, "Fecha assim")
- Terminar um exercício de professor ou aprender uma técnica nova dá um bônus pela dificuldade: Difícil +3, Muito difícil +5, Além +8.
- Fica fora do limite de 1 vez por dia.
- Aplicado retroativo (Victor: "Aplica"): papel 1 minuto +3, Kage Bunshin +5, folha correndo +8.

### 15.2c Regras da mestra usadas em cena (30/12/2026)
- Refazer algo que ele já acertou: +5.
- Signature de persona usada sem o olho dourado aceso: a primeira vez é Controle Muito difícil; depois fica Difícil.

### 15.0 O ritmo agora é do Victor (pedido dele em 01/01/2027: "quero aumentar eu mesmo o quanto evolui diariamente os atributos")
- Na ficha, aba Ficha > Perícias, o quadro **Ritmo da evolução: você ajusta** deixa o Victor mudar todos os números desta seção: pontos do dia jogado, do salto de tempo e do marco, o custo para subir, a cada quantos pontos de proficiência o atributo sobe e quanto ele sobe, e um **ritmo geral** que multiplica todos os pontos (1 = normal, 2 = dobro).
- Os números abaixo são o **padrão combinado** (o botão Voltar ao combinado põe eles de volta). **Vale o que estiver na ficha.** Mudar o ritmo vale para os próximos treinos e não refaz os antigos.
- O quadro **Registrar treino** soma os pontos sozinho: escolhe a perícia, o tipo (dia jogado, salto principal ou secundário, marco) e o resultado. O dia jogado guarda o dia da campanha e avisa se a perícia já ganhou naquele dia (a regra de 1 vez por dia continua; dá para somar mesmo assim, se a mestra liberar).

### 15.3 Subir
- Subir 1 de proficiência custa **20 + 2 × a proficiência atual** (a fórmula da pendência antiga).
- O atributo sobe 1 a cada 5 pontos de proficiência que ele ganhar, até o teto genético.
- Os olhos ficam de fora: o Sharingan sobe por marco de história e uso de verdade (Sharingan v3), e o Ketsugan pelos níveis que o Victor definir.

### 15.4 Onde o Kenji está (fim do dia 5, atualizado em 31/12)
- Controle de Chakra: subiu de **6 para 7**, progresso **0/34**. Conta: 7 (até o dia 2) + 2 (dia 3, papel de natureza) + 2 (dia 4, papel do minuto, falha que move) + 3 (dia 4, aprendeu a sentir o chakra dos outros) + 2 (dia 5, folha andando) = 16/32; mais os marcos 3 + 5 + 8 = 32/32.
- Atletismo (proficiência 5): **5/30** (2 do dia 1 + 3 do dia 2, sucesso limpo carregando os sacos do seu Goro).
- Taijutsu básico (proficiência 5): **7/30** (dia 2: 3, dia 3: 2, dia 5: 2).
- Proficiência ganha desde a regra: Controle 1 (o atributo sobe a cada 5).
- O truque da avó Ume é teste de Controle de Chakra, fora do progresso (decidido em 31/12, §17).
- Na ficha (kenji-ficha, versao 2026-12-31): a página sobe a proficiência sozinha quando o progresso chega no alvo e sobe o atributo a cada 5 ganhos, até o teto. Quando a base da perícia tem dois atributos, ela não escolhe: avisa que falta escolher.

## 16. Ecos do Ketsugan: molde e preço (aprovado pelo Victor em 31/12/2026: "Grava assim")

Pedido do Victor: "a mesma questão dos jutsu do Menma é de todo e outro qualquer eco".

- Todo eco segue o mesmo molde: uma signature, as técnicas da Sincronização e uma ultimate.
- Todo eco paga o mesmo preço: a Trilha de Influência própria dele, de 0 a 10, que sobe 1 a cada cena em Sincronização com ele. Faixas: 1–3 só presença; 4–6 impulsos (teste de Calma/Vontade sob provocação); 7–9 o eco pode exigir uma ação por sessão; 10 ele assume por uma cena e a trilha volta a 5. Reduz com tempo sem ele e com cenas de vínculo.
- Específico do Menma (fica só nele): +1 extra na trilha ao usar a Bijūdama, e a Bijūdama desgasta o selo (−5 de integridade por uso, recupera +1 por semana sem Sincronização com ele, até 90).
- Na ficha: cada eco desbloqueado mostra a sua trilha no cartão da aba Personas, com − e +. Naruto do início começa em 0. O Menma também ficou em 0: a ficha não tinha número para ele, e o Kenji ainda não usou a Sincronização em jogo.

### 16.1 Só 3 ecos na cabeça (Victor, 31/12/2026)

Pedido do Victor (31/12/2026): "colocar uma regra de só 3 Ecos na cabeça por momento. Esses 3 podem ser trocados a cada descanso". Como a mestra lê a regra (o Victor pode mudar qualquer ponto):

- Na cabeça do Kenji cabem **até 3 ecos desbloqueados** ao mesmo tempo. Esses 3 podem conversar com ele.
- A **persona atual** é sempre um dos 3. Trocar a persona atual entre eles custa 0 e pode ser a qualquer momento. Só a persona atual empresta a signature e a Sincronização.
- Um eco desbloqueado que não está entre os 3 fica **guardado**: não fala e não pode ser persona atual. Guardado ainda pode **sentir** algo forte por dentro (um eco ligado a ele, um lugar da história dele), mas não fala, não empresta nada e não age; o Kenji, no máximo, percebe um aperto ou um calor sem palavras.
- Quem está na cabeça só muda **num descanso** (uma noite de sono). Aí o Kenji guarda e traz quem quiser, até 3.
- Eco recém-conectado entra na cabeça na hora se houver vaga; sem vaga, fica guardado até o próximo descanso.
- Hoje: **Naruto do início (persona atual) e Menma**, 2 de 3 vagas.

Na ficha, a aba Personas mostra "Na cabeça: x/3", deixa trocar a persona atual só entre os 3 e tem um botão de descanso para mudar quem está na cabeça. Todos os ecos aparecem na aba (pedido do Victor em 31/12: "queria os ecos visiveis na ficha, indepedente do Kenji não ter conhecido"), com nome, local e peso; os não conectados ficam marcados e não entram na cabeça. Segredos (requisitos, ganchos) continuam só na área do mestre.

## 17. Decisões da mestra sobre as pendências do jogo (decidido pela mestra em 31/12/2026, a pedido do Victor: "Defina por mim essas decisões")

1. **Fôlego do olho aceso fora de luta.**
   - **Sharingan:** segue a Sharingan v3 (manutenção por minuto fora de luta). Para o Kenji: acender custa 5 de chakra; aceso, 2 de chakra e **5 de Fôlego por minuto** (3 do sangue diluído + 2 do despertar recente). Quando a mestra disser que o despertar recente passou, fica 3 de Fôlego por minuto.
   - **Reflexo:** olho que acende e apaga num instante (emoção, ou o truque da avó apaga na hora) custa **5 de Fôlego de uma vez**, sem chakra.
   - **Ketsugan fora de luta** (aceso sozinho perto de um eco, ou durante a conexão do coração): **10 de Fôlego por minuto**, sem chakra da Kurama. Em luta continua valendo a Parte B da Sharingan v3 (chakra da Kurama, sem Fôlego).
   - **Volta:** como o resto do Fôlego (a ficha enche com o descanso; uma noite de sono sempre devolve inteiro). Fôlego zerado com o olho aceso: apaga e −10 em testes mentais na cena (regra que já existia).
2. **Vontade do Fogo, como volta.** Volta 1 ponto (máximo 1) quando o Kenji protege alguém ou cumpre uma promessa importante em cena sem pedir nada em troca; se isso não acontecer, volta sozinho no começo de cada mês de jogo.
3. **Persona atual: Naruto do início.** É com quem o Kenji fala desde o dia 3. O Menma continua desbloqueado e fala quando a mestra quiser; trocar continua custando 0. (Desde 31/12, os dois estão entre os 3 ecos na cabeça, §16.1.)
4. **Chakra da turma:** Taro (Akimichi Genta) 250, Itsuki 140, Ren 130, Chihiro 110, Yui 100. O Kōsuke tem 550 (aprovado em 30/12). O do Kenji não é número fixo: sai da tabela por faixa da §1.
5. **Truque da avó Ume (apagar o olho):** teste de Controle de Chakra, mas fica fora do progresso, porque é sobre o olho (os olhos ficam de fora, §15.3).

## 18. Konoha sob o Minato (aprovado pelo Victor em 31/12/2026: "Sim, pode aplicar tudo isso após o novo design da ficha ser feito")

Dez reformas do governo do Minato. É o que a vila vive hoje e o que um adulto de Konoha sabe. Nenhum rank novo: os postos da §14 ficam como estão. Os ganchos de cada uma (o que a mestra guarda) estão no caderno, seção 9, "Reformas do Minato: ganchos".

1. **Academia sem atalho.** Ninguém se forma antes dos 11 ou 12 anos, nem gênio. A formatura continua por volta dos 12 (caderno, seção 7). Por isso a Jun não pode adiantar o Kenji e ensina por fora, terça e quinta.
2. **Unidade das bijū.** Esquadrão de 4 ou 5 pessoas que responde só ao Minato, com o Jiraiya de fonte pelo mundo. Caça sinais de bijū solta: crateras, mares agitados, florestas queimadas.
3. **Clãs se misturando.** Turmas mistas por regra, sensei de um clã ensinando aluno de outro e um fundo de bolsas para clã pequeno. Os Uchiha são os que mais resistem; o Fugaku aceita por fora e reclama por dentro.
4. **Hiraishin da vila.** Marcas escondidas em pontos-chave (portões, Academia, Torre do Hokage), e pouca gente sabe onde estão. Konoha tem fama de impossível de atacar de surpresa.
5. **Missões de vínculo.** Para manter a paz, genin e chūnin ajudam outras vilas em missões pequenas.
6. **Ninja médico em cada equipe.** A Tsunade convenceu o Minato: toda equipe de missão B para cima leva um ninja médico. A Academia ganhou uma turma optativa de primeiros socorros.
7. **Lar dos órfãos da guerra.** Lar com bolsa para as crianças que perderam os pais na última guerra entrarem na Academia.
8. **Polícia mista.** A Polícia de Konoha deixa de ser só Uchiha e passa a ter gente de outros clãs. O Fugaku continua capitão; os Uchiha leem a mudança como desconfiança.
9. **Mural de pedidos.** Missão D continua sendo só de genin com equipe, como no cânone. Para aluno da Academia existe o **pedido de ajuda**: tarefa pequena pedida por alguém da vila, só com autorização dos pais, paga em moedinhas, **não conta como missão e não sobe posto**. O trabalho de sábado com o seu Goro entra aqui (falta a autorização da avó Ume).
10. **Escola do selo.** O Minato e os poucos Uzumaki que sobraram em Konoha mantêm uma salinha de fūinjutsu para quem tem sangue Uzumaki. A Akari e o tio Sora podem dar aula lá.

**A Jun e a reforma 1** (Victor, 31/12/2026: "Fica assim"): a regra da Academia sem atalho veio depois da formatura da Jun. Ela formou aos 10 (caderno, seção 7) e é da última turma que ainda pôde se formar cedo, o que também ajuda a entender por que ela entende bem o Kenji.


## 19. Formas da Kurama (decidido pela mestra em 01/01/2027, a pedido do Victor: "Preciso que adicione/melhore a área da Kurama e o sistema de formas dela. Preciso que adicione o 1 Caudas e a forma de Chakra, efeitos de cada forma, buffs e debuffs como ativar e geral.")

Organiza numa escada só tudo o que já estava aprovado (§6, §6.5, §13, Sharingan v3 Parte B) e o que estava só no Bijū Beta (REG-134 a 148, `sistema-bijuu-beta.md` no Box, §7 a §9 e §11). Onde o beta e uma decisão mais nova discordam, vale a decisão nova: **olhos dourados de pupila vertical** (não vermelhos), **manto sem orelhas** (a arte), **marcas nas bochechas desde sempre** (só engrossam). Tudo o que está marcado como **decisão da mestra** pode ser mudado pelo Victor. A ficha calcula os números de hoje; aqui ficam só as regras e as fórmulas.

### 19.1 A escada

| # | Forma | Visual | Arte na ficha |
|---|---|---|---|
| 0 | **Transbordo calmo** (forma inicial) | Chakra azul do Kenji com vento, e só um fio laranja dela | `img/kenji-chakra-simples-v4.webp` |
| 1 | **Forma de chakra** (vazamento) | Aura de chakra laranja em volta do corpo, olhos dourados, marcas mais grossas, caninos e unhas, calor; o desenho do selo aparece na barriga | `img/kenji-kurama.webp` |
| 2 | **Manto de 1 cauda** | Manto de chakra vermelho-alaranjado translúcido, 1 cauda, garras de chakra, postura baixa, chão racha | `img/kenji-uma-cauda-v2.webp` |
| 3 | **Manto de 2 caudas** | Manto mais denso, postura de quatro apoios, roupa chamuscada nas bordas | sem arte ainda |
| 4 | **Manto de 3 caudas** | Manto espesso, rugido com onda de pressão | sem arte ainda |
| 5 | **4 caudas ou mais** (mini-bijū) | Pele queimando sob chakra escuro, silhueta de raposa. No cânone o hospedeiro perde a consciência | sem arte ainda |
| — | **Manto dourado** (horizonte) | Chakra dourado limpo, sem queimar | a arte 04 do Kenji do futuro |

"Forma de chakra" é o que o Victor pediu com esse nome: a aura da Kurama sem cauda, que é a mesma coisa que o "vazamento" das regras antigas. O nome novo vale na ficha; "vazamento" continua servindo como sinônimo.

### 19.2 Como cada forma sai (três travas: corpo, controle, relação)

Estágio seguro exige as três travas do beta §8: **idade** (corpo), **Controle de Chakra** (técnica) e **relação** (vontade dela). Emergência fura uma trava pagando risco; furar duas é colapso de história, não escolha de menu.

| Forma | Controle recomendado | Relação mínima para sair por vontade | Gatilho quando não é voluntária |
|---|---:|---:|---|
| Forma de chakra | 25 | −1 | 3 ou mais, com falha no teste de calma |
| 1 cauda | 30 | 0 | 4 ou mais, em emergência (amigo caído, Vida baixa, ameaça de morte) |
| 2 caudas | 40 | 0 | 5, saindo da 1 cauda, quando é colapso |
| 3 caudas | 55 | +1 | 5, saindo da 2 caudas, quando é colapso |
| 4 caudas ou mais | 70 | +2 | evento de campanha |

**Por idade** (beta §8; "vol" = voluntária se Controle e relação batem, senão vira emergência):

| Idade | Forma de chakra | 1 cauda | 2 caudas | 3 caudas | 4+ |
|---|---|---|---|---|---|
| até 8 (**Kenji hoje**) | involuntária | emergência | colapso | não acontece | não acontece |
| 9 a 11 | só em treino supervisionado | só em treino (relação −1 ou mais), senão emergência | emergência | colapso | não acontece |
| 12 | vol | vol | vol com relação 0+, senão emergência | emergência | colapso |
| 13 a 15 | vol | vol | vol | vol com relação +1, senão emergência | emergência |
| 16 ou mais | vol | vol | vol | vol | vol com relação +2, senão emergência |

- **Teste de ativação** (só para forma voluntária): 50 + Controle + Relação × 2 − (dificuldade da forma − 10). Falhou: não sai, cobra 5 de Fôlego e frustração na cena. Não sai descontrolada.
- **Treino de manto:** nunca na Academia nem em público; lugar isolado e alguém que saiba do segredo e possa conter (beta §12). O marco mais importante é **parar por vontade**.
- Aos 6 anos nada muda do que a §6.2 já dizia: nada voluntário, 1 cauda só em emergência, 2 caudas só como colapso, 3 ou mais não acontece.

### 19.3 Bônus (o que ganha)

Bônus brutos por forma (beta §7.2). **O que vale é o menor entre o bruto e o teto do corpo pela idade** (o corpo é o gargalo). Os bônus não sobem atributo nem ficha; só valem enquanto a forma dura.

| Forma | Precisão, Taijutsu e Velocidade | Defesa | Dano | Tira de cada golpe recebido | Ninjutsu bruto |
|---|---:|---:|---:|---:|---:|
| Forma de chakra | +3 | +2 | +1 | 1 | +1 |
| 1 cauda | +5 | +4 | +2 | 2 | +2 |
| 2 caudas | +8 | +5 | +3 | 3 | +3 |
| 3 caudas | +10 | +7 | +5 | 4 | +4 |
| 4 caudas | +13 | +9 | +7 | 6 | +5 |

| Teto do corpo | Precisão/Tai/Vel | Defesa | Dano |
|---|---:|---:|---:|
| até 8 anos | +5 | +4 | +2 |
| 9 a 11 | +8 | +6 | +3 |
| 12 | +11 | +8 | +5 |
| 13 a 15 | +14 | +10 | +6 |
| 16 e 17 | +18 | +13 | +9 |
| adulto | +24 | +20 | +18 |

Outros ganhos, em toda forma com chakra dela:
- **Cura em luta** (cura da Kurama, §6.5): +1 de Vida por rodada na forma de chakra e na 1 cauda, +2 na 2 caudas, +3 na 3 caudas, +5 na 4+.
- **Garra de chakra** (a partir da 1 cauda, §6.2 item 4): ataque corporal que o manto paga, sem Fôlego.
- **Redução de dano:** nunca passa de metade do golpe. Não reduz genjutsu, selo, veneno nem dano interno.
- **A porta abre** (§13): a barra dela cresce enquanto a forma dura. Abertura = reserva em repouso + 500 × caudas − 250, no máximo 5.000 (com a reserva em repouso de 250: 1 cauda 500, 2 caudas 1.000, 3 caudas 1.500, 4 caudas 2.000, que é o que a §13 já dizia). A parte nova chega pelo **fluxo da forma**: 10 × (caudas + 1) por rodada (forma de chakra 10, 1 cauda 20, 2 caudas 30...). Ao cair a forma, o que passar da reserva em repouso volta para dentro. **Decisão da mestra:** junta a abertura da §13 com o fluxo por rodada do beta §7.5.
- **Chakra dela paga primeiro:** na forma, ninjutsu bruto, reforço do corpo e Kawarimi saem do chakra dela antes do próprio (beta §7.5). Genjutsu, médico e fūinjutsu fino continuam sem poder usar o chakra dela (§1).
- **Ketsugan:** o chakra dela em uso é o pré-requisito do Ketsugan e do olho fundido (Sharingan v3 Parte B). Na forma, o olho pode acender pelo custo do Dōjutsu.
- **Sentir emoção ruim:** −10 de dificuldade enquanto o chakra dela está fora (§6.4).
- **3 caudas ou mais:** +1 PA restrito (só mover, defender, agarrar, proteger alguém ou garra de alcance; nunca segundo soco forte nem segundo jutsu).

### 19.4 Penalidades (o que custa)

| Forma | Fôlego por rodada | Vida por rodada | Rodadas seguras (base) | Teste de direção (dificuldade) | Selo ao sair | Sensor comum (40) percebe |
|---|---:|---:|---:|---:|---|---:|
| Forma de chakra | 5 | 0 | 3 | 10 | 0 | 50% |
| 1 cauda | 8 | 3 (da 2ª rodada) | 3 | 20 | −1 (seguro) ou −2 | 70% |
| 2 caudas | 12 | 4 (da 2ª rodada) | 3 | 35 | −1 ou −2 | 90% |
| 3 caudas | 16 | 6 (da 2ª rodada) | 4 | 50 | −1 ou −2 | 90% |
| 4+ caudas | 22 | 10 (da 2ª rodada) | 3 | 65 | −2 e −5 por cena | todos |

- **Rodadas seguras:** base da forma, +1 com relação +2 ou mais, −1 com relação −3 ou menos, +1 com Controle pelo menos 20 acima do recomendado. Entre 1 e 6.
- **Passou do seguro** (cada rodada a mais): Fôlego dobra, Vida +50%, selo −1% e novo teste de direção com +10 de dificuldade por rodada a mais (§6.4, §13).
- **Selo ao sair (decisão da mestra):** a §13 diz que cada evento de cauda cobra integridade, e o beta cobra −2% quando a forma sai acima do seguro. Fica assim: **toda cauda que sai tira 1%** se a forma era segura para a idade, **2%** se saiu em emergência ou colapso; a forma de chakra não tira; 4 caudas ou mais tira mais 5% por cena. Aos 6 anos toda cauda é emergência ou colapso, então −2%.
- **Jutsu fino:** +5 de dificuldade na forma de chakra, +10 na 1 cauda; a partir da 2 caudas jutsu fino (genjutsu, clone preciso, folha, parede) não sai sem parceria.
- **Controle para moldar:** nos testes de moldar chakra, o Controle vale 3 a menos por cauda.
- **Velocidade do manto não dá PA** até a 2 caudas (beta §7.4); sem essa trava o manto quebraria o combate.
- **Fôlego zerado:** a forma cai na hora e o Kenji cai junto (de joelhos ou desmaiado, decide a cena). Fôlego não fica negativo para comprar rodada.
- **Segredo:** o chakra dela tem assinatura. Chance de um sensor comum (valor 40) perceber = 50 + 40 − ocultação (calmo 70, abalado 55, forma de chakra 40, 1 cauda 20, 2 e 3 caudas 0, 4+ automático). Sucesso diz "chakra grande e estranho, não humano", não o nome dela. Criança que vê conta como medo e boato; adulto ninja entende o bastante para agir (beta §11).

### 19.5 Direção: o Kenji ainda manda no corpo?

Teste de direção = 50 + Controle + Relação × 2 − dificuldade da forma − 10 por rodada além do seguro − modificadores (voz querida chamando −10, protegendo alguém −5, provocação no ponto fraco +10, fome ou exaustão +5), entre 5 e 95 (§1). Rola ao sair, ao passar do seguro, ao subir de forma e ao tentar parar no meio da raiva. **Resultado pela margem** (beta §9, agora na ficha):

- **Sucesso: direcionado.** O Victor escolhe alvo e ação (sem jutsu fino).
- **Falha por 1 a 20: feral focado.** Ataca a ameaça mais próxima; o Victor ainda escolhe como (garra, empurrão, proteger com o corpo), mas não escolhe parar nem poupar com precisão.
- **Falha por 21 a 40: feral solto.** Ataca quem se mexer por último, até amigo no caminho. Reteste a cada rodada ou a cada voz querida.
- **Falha por 41 ou mais, ou rolou 96 a 100: perdido.** Ela ou o instinto assume por 1 rodada; a mestra narra. Reteste com −10 se alguém querido chamar. Uso raro e só no tom combinado com o Victor.

### 19.6 Quando a forma cai

- **Exaustão** (1 cauda ou mais): −3 de Precisão e defesa por 2 rodadas. A forma de chakra curta não exaure.
- **Fome e sono pesado** na cena seguinte, proporcionais ao gasto. 2 caudas ou mais: roupa chamuscada para explicar em casa. 4+: pele queimada e dias de recuperação, cicatriz possível.
- O que a barra dela tiver acima da reserva em repouso volta para dentro.

### 19.7 Transbordo calmo (forma 0)

É o que já existia como reserva acessível (REG-148, §13): não tem bônus, não é estágio de combate. O chakra dela entra sozinho quando o próprio acaba ou cai abaixo de 25%. Paga ninjutsu bruto, reforço do corpo e Kawarimi; controle fino só pela metade; não paga genjutsu, médico nem fūinjutsu fino. Repõe +3 por rodada calmo, +28 por hora descansando, +56 por hora dormindo.

**Faixas por cena (decisão da mestra, beta §20.5):** as faixas antigas "até 39 / 40 a 91 / 92+" eram 30% e 70% da reserva antiga de 130 e ficaram velhas quando a reserva virou 250. Agora são **porcentagem da reserva em repouso**: verde até 30%, amarela de 30% a 70%, vermelha acima de 70% (com a reserva de 250: verde até 74, amarela de 75 a 174, vermelha 175+). A relação muda as faixas: −3 ou menos, verde só até 20%; +2 ou mais, verde até 45% e amarela até 85%. Amarela: calor, olhar estranho por instantes, fome depois. Vermelha: teste de calma; falha dá marcas temporárias.

### 19.8 Selo por faixa de integridade (beta §2.2, referência para a mestra)

90 a 100 fechado; 75 a 89 respirando (olhos mudam por segundos sob estresse); 50 a 74 instável (falha no teste de calma dispara uma forma acima da esperada); 25 a 49 rachado (vaza com frequência, febre; a Mordaça já quebrou abaixo de 50, §13); 1 a 24 colapso iminente (caudas sobem sozinhas sob gatilho); 0 aberto (evento de campanha). Descanso não repara selo; só manutenção de quem entende de fūinjutsu.

### 19.9 Manto dourado (horizonte, números provisórios da mestra)

Não é regra de jogo agora: é o destino que a visão mostrou (o Kenji do futuro com o manto dourado da Kurama). Fica registrado para o sistema ter ponta, e a mestra revisa quando chegar perto.

- **Modo Chakra da Kurama:** o Kenji puxa o chakra dela para si numa cena de marco dentro do selo (no cânone, o Naruto tirou o chakra dela à força). Requisito: 16 anos ou mais e Controle 80 ou mais. Bônus pelo teto da idade (bruto igual ao de 6 caudas: +17 / +13 / +11, tira 8 de cada golpe), +1 PA livre, sem teste de direção, sem perda de selo e sem exaustão. Custa 6 de Fôlego por rodada, sem Vida; cura +3 por rodada. Risco: com relação abaixo de +3, no começo de cada rodada ela pode puxar o chakra de volta (teste de direção, dificuldade 30); falhou, o manto cai e o Kenji perde 20 de Fôlego. Sensor: todos percebem.
- **Modo Kurama (parceria):** só com relação +5 (beta §7.6). Igual ao de cima, sem o puxão, com Bijūdama em parceria e, mais tarde, a forma de raposa gigante.
