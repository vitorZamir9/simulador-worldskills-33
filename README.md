# Simulador WorldSkills #33

Simulador de treino para a ocupação 33, Tecnologia Automotiva. Versão 0.9, para Windows.

Projeto independente, sem ligação oficial com a WorldSkills.

## Baixar

**[Baixar o Simulador WorldSkills 0.9 (69 MB)](https://github.com/vitorZamir9/simulador-worldskills-33/raw/main/Simulador-WorldSkills-0.9-Windows.zip)**

1. Baixe o arquivo e extraia o zip.
2. Abra `Simulador WorldSkills.exe`. Não precisa instalar nada nem ter internet.
3. Se o Windows mostrar um aviso azul, clique em "Mais informações" e em "Executar assim mesmo". O aviso pode aparecer porque o jogo não tem assinatura digital.
4. Na primeira vez, a abertura pode levar cerca de um minuto, com um tempo sem nada na tela. Espere. Depois abre em segundos.

## Novo na 0.9

- Motor novo em 3D, peça por peça: bloco, cabeçote com câmaras e válvulas, comandos, corrente, virabrequim, pistões, bielas, bronzinas, bombas, coletores, alternador e compressor.
- O mesmo motor aparece no cavalete, na mesa, na mão e no cofre do carro.
- Cofre refeito: câmbio, motor de partida, alternador com correia, coletor de escape, admissão com borboleta, caixa do filtro, radiador e mangueiras.
- Sensores, injetores e chicote mudaram de lugar para combinar com o motor novo.
- Manual com fotos novas e com o lugar certo de cada sensor.

## Fotos

![Menu do Simulador WorldSkills, com o carro na oficina](fotos/menu.jpg)

![Box com o carro no elevador, painel vermelho, monitor e bancada de EPI](fotos/box.jpg)

![Carro erguido no elevador de tesoura](fotos/elevador.jpg)

![Lista de aulas de injeção e ignição](fotos/aulas.jpg)

A ordem de serviço diz a reclamação do cliente e por onde começar.

![Ordem de serviço de um motor que treme](fotos/ordem-servico.jpg)

### Elétrica do carro

Farol baixo ligado, com o caminho do fio aceso. Laranja é o positivo, azul é o comando do relé e branco é a massa.

![Carro com o chicote aceso por dentro da lataria, da frente até a traseira](fotos/caminho-do-fio.jpg)

![Esquema do farol baixo, com fusíveis, relé, chave, lâmpadas e massa](fotos/esquema-farol.jpg)

![Traseira do carro com as luzes de freio acesas](fotos/luz-freio.jpg)

Motor do vidro e trava, com o forro da porta fora.

![Porta do motorista sem forro, vista de dentro](fotos/porta.jpg)

### Diagnóstico no carro

![Cofre do motor, sem a capa](fotos/carro-cofre.jpg)

![Motor no cofre, com o escape na frente e os injetores atrás](fotos/motor-no-carro.jpg)

![Injetores, bobinas, corpo de borboleta e caixa do filtro de ar](fotos/injetores.jpg)

![Multímetro no motor de partida, com a ponta no borne 50](fotos/motor-partida.jpg)

Multímetro no conector da bobina 2, com o passo na parte de baixo.

![Pontas do multímetro no conector da bobina 2 e o visor em 12,58 V](fotos/carro-multimetro.jpg)

De dentro, você gira a chave, pisa no acelerador e liga o scanner.

![Interior do carro, visto do banco do motorista](fotos/carro-interior.jpg)

Osciloscópio no sensor de rotação, no painel com o esquema elétrico.

![Osciloscópio mostrando o sinal do sensor de rotação, com o motor a 820 rpm](fotos/motor-osciloscopio.jpg)

### Motor no cavalete

![Box do motor, com o cavalete azul e a estante de peças novas](fotos/box-motor.jpg)

![Motor de perto, com coletor de admissão, injetores e alternador](fotos/motor-perto.jpg)

![Catraca na mão, na frente do motor](fotos/motor-catraca.jpg)

![Súbito medindo o cilindro do bloco](fotos/motor-medida.jpg)

As peças que saem ficam na mesa.

![Peças do motor organizadas na mesa](fotos/motor-mesa.jpg)

Compressão e vazamento em cada cilindro.

![Quatro cilindros em corte, com os medidores de compressão](fotos/compressao-vazamento.jpg)

### Na roda e no freio

O torquímetro dá o clique em 50 Nm, e o mapa mostra o aperto de cada parafuso.

![Torquímetro apertando o parafuso da roda, com o mostrador em 50 Nm](fotos/roda-torquimetro.jpg)

Roda fora, soltando o parafuso da pinça com a catraca.

![Catraca soltando o parafuso da pinça de freio](fotos/freio-pinca.jpg)

### Controles

![Tela para trocar as teclas](fotos/controles.jpg)

## O que tem

- Freio dianteiro e farol: desmontar, medir, achar o defeito, consertar e remontar.
- Elétrica do carro: 457 defeitos em 15 circuitos, com multímetro.
- Elétrica e injeção do motor: 292 defeitos em fios, sensores, injetores, bobinas e relés, com scanner, multímetro e osciloscópio.
- Motor no cavalete: desmontar, medir, montar, pôr no ponto e testar os cilindros.
- Manual com fotos e passo a passo.
- Controles editáveis.
- Nota no fim.

| Modo | Ajuda |
|---|---|
| Aprender | Mostra cada passo e o porquê |
| Treino | Aperte `H` para pedir dica. Dica não tira ponto |
| Prova | Nenhuma ajuda, com tempo contando |

## Apertar parafuso

1. Escolha a catraca (`2`) ou o torquímetro (`3`). `Q` e `E` trocam o soquete, e a roda do mouse ajusta os Nm.
2. Mire no parafuso, segure o botão esquerdo e puxe o mouse para baixo.
3. No torquímetro, solte no clique. Se continuar puxando, passa do torque.

## Aviso

O carro e os valores são fictícios. Para trabalhar em um carro de verdade, use o manual da montadora. O simulador ainda não foi validado por um treinador da ocupação.

## Licenças de terceiros

Feito com Godot Engine (licença MIT) e fonte Inter (SIL Open Font License 1.1).

Modelos 3D de Ryn.Works (reyn.ad), literallylara, Arm MTEd. e Zarrar Abbas, em CC BY 4.0, com cor, tamanho e posição mudados. O motor foi adaptado de dois modelos, "300Tdi", de Andrew Andjelic (MIT), e "HONDA Bseries b20 Vtec ENGINE", de migobmx (CC BY 3.0), com medidas, proporções e cores mudadas. Lista completa e links em [LICENCAS.txt](LICENCAS.txt).
