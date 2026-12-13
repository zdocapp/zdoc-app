<div align="center">
  
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/knob-tea-header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/knob-tea-header-light.svg">
  <img src="assets/knob-tea-header-light.svg" alt="Knob &amp; Tea — bule e xícara em pixel art sobre uma bandeja de madeira" width="760">
</picture>

<img src="https://readme-typing-svg.demolab.com?font=Georgia&size=20&pause=1500&color=8C9A76&center=true&vCenter=true&width=500&lines=A+moment+of+stillness.;Turn.+Pour.+Breathe." alt="Typing SVG">
  
![Platform](https://img.shields.io/badge/Platform-ESP32--S3-656D66?style=flat-square&labelColor=30363D)
![Framework](https://img.shields.io/badge/Framework-ESP--IDF-656D66?style=flat-square&labelColor=30363D)
![Category](https://img.shields.io/badge/Category-Interactive%20Art-656D66?style=flat-square&labelColor=30363D)
![Status](https://img.shields.io/badge/Status-In%20Development-8C9A76?style=flat-square&labelColor=30363D)

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/3Rwcolxxxsar/knob-and-tea">Deutsch</a> | 
<a href="https://zdoc.app/en/3Rwcolxxxsar/knob-and-tea">English</a> | 
<a href="https://zdoc.app/es/3Rwcolxxxsar/knob-and-tea">Español</a> | 
<a href="https://zdoc.app/fr/3Rwcolxxxsar/knob-and-tea">Français</a> | 
<a href="https://zdoc.app/ja/3Rwcolxxxsar/knob-and-tea">日本語</a> | 
<a href="https://zdoc.app/ko/3Rwcolxxxsar/knob-and-tea">한국어</a> | 
<a href="https://zdoc.app/pt/3Rwcolxxxsar/knob-and-tea">Português</a> | 
<a href="https://zdoc.app/ru/3Rwcolxxxsar/knob-and-tea">Русский</a>

<p>
  <strong>Trazendo a arte oriental do chá para a interação digital.</strong><br>
  Gire o botão para vivenciar o enchimento, o serviço e o despejo alto; deslize a tela para observar o bule e o fluxo de água sob diferentes ângulos.
</p>

</div>

## Visão geral
O hardware deste projeto é baseado na [`placa de demonstração ESP32-S3`](https://github.com/osptek/devboard-esp32s3_demo) da OSPTEK, combinada com uma placa adaptadora AMOLED e uma tela [`AMOLED de 2,14 polegadas 480×480`](https://github.com/osptek/display-tft-3.95inch-480x480), sem necessidade de soldagem adicional. O software é gravado pela plataforma online da OSPTEK.
A interação utiliza o [`encoder rotativo EC11`](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) (pressionar e girar) integrado à `ESP32-S3 Demo Board`.

<details>
<summary><b>Capacidades de interação do EC11 e componentes oficiais</b></summary>

A seguir estão descritas as capacidades de hardware e interações extensíveis de um encoder incremental bifásico A/B EC11 comum. Para as operações implementadas atualmente neste projeto, consulte [Basic Controls](#basic-controls). Interações de clique exigem um modelo com botão independente conectado a um GPIO; pulsos por volta, posições mecânicas e configuração do botão variam conforme o modelo — consulte as [especificações da série Alps Alpine EC11E](https://tech.alpsalpine.com/e/products/category/encorders/sub/01/series/ec11e/) como referência.

#### Suportado diretamente: captura básica de entrada

| Interação | Sinal e limites |
| --- | --- |
| Rotação horária / anti-horária, incremento ou decremento relativo | Decodifica a direção a partir das transições de fase A/B e acumula a contagem; ainda exige debounce e decodificação adequada. A correspondência entre um clique mecânico e um passo de software depende do modelo e do método de decodificação. |
| Pressionar / soltar | Lê o estado ligado/desligado do botão independente; aplica-se apenas a modelos com botão conectado e também requer debounce. |

#### Requer reconhecimento combinado por software

| Interação | Método de reconhecimento |
| --- | --- |
| Clique simples, duplo clique, multiclique | Conta sequências de pressionar/soltar e avalia intervalos entre cliques; pode usar os eventos correspondentes de `espressif/button`. |
| Toque curto, toque longo, manter pressionado | Detectado com base na duração do pressionamento e nos limiares; pode usar eventos de toque longo de `espressif/button`. |
| Segurar e girar, girar após toque longo | Combina estado do botão, duração do pressionamento e eventos de rotação na camada de aplicação; exige coordenar prioridades entre clique, toque longo e rotação. |
| Rotação rápida / lenta, ajuste grosso / fino | Estima a velocidade de rotação a partir da contagem por unidade de tempo ou do intervalo entre eventos adjacentes para mapear o tamanho do passo; a precisão sofre influência da amostragem e de pulsos perdidos. |
| Rotação contínua, giro reverso, parada da rotação | Determinado por direção, incremento acumulado e tempo limite sem novos eventos de rotação; detectar parada exige um tempo de espera definido em software. |
| Limite superior / inferior, zeragem relativa da contagem | Feito por contagem e verificação de faixa em software; `knob` oferece limites de contagem e eventos de retorno a zero, sendo o zero uma referência de software. |

#### Não realizável diretamente apenas com um EC11 comum

| Interação ou capacidade | Hardware ou condições adicionais necessários |
| --- | --- |
| Apenas tocar no botão, deslizar, multitoque, pairar (hover) | Requer sensor capacitivo, tela sensível ao toque ou outros sensores. |
| Detectar força do toque, diferenciar pressão leve / forte, medir profundidade contínua | Um botão comum fornece apenas estado ligado/desligado; requer sensor de força ou deslocamento. |
| Empurrão lateral, inclinação tipo joystick, detecção de puxar | Requer chave multidirecional, mecanismo dedicado ou sensores. |
| Saber o ângulo absoluto ou zero físico ao ligar, ou rastrear giros desligado | Pulsos incrementais refletem apenas mudanças relativas; requer encoder absoluto ou hardware adicional de referência. |
| Vibração ativa, amortecimento programável, retorno ativo, batentes mecânicos variáveis | Requer motor ou outro atuador com controle de acionamento; os cliques mecânicos fixos do EC11 não podem ser alterados por software, e limites em software não impedem fisicamente o botão de continuar girando. |

As combinações de software e extensões de hardware acima são apenas referências de capacidade; os recursos realmente suportados pelo firmware atual constam em [Basic Controls](#basic-controls).

#### Componentes oficiais de software da Espressif

| Componente | Finalidade | Links oficiais |
| --- | --- | --- |
| `espressif/knob` | Decodificação por software bifásica A/B com rotação esquerda/direita, limites de contagem e eventos de retorno a zero. | [Registro de componentes](https://components.espressif.com/components/espressif/knob) · [Código-fonte](https://github.com/espressif/esp-iot-solution/tree/master/components/knob) · [Documentação](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) |
| `espressif/button` | Gerencia botões independentes com eventos de pressionar, soltar, clique simples, duplo, múltiplo e toque longo; gestos combinados com rotação são implementados na camada de aplicação. | [Registro de componentes](https://components.espressif.com/components/espressif/button) · [Código-fonte](https://github.com/espressif/esp-iot-solution/tree/master/components/button) · [Documentação](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/button.html) |

`knob` é uma solução de decodificação por software de baixa velocidade; a documentação oficial indica uma faixa aplicável inferior a 30 pulsos por segundo e não garante 100% de precisão na contagem. Para contagens mais rápidas ou precisas, utilize o [PCNT por hardware](https://docs.espressif.com/projects/esp-idf/zh_CN/v5.5.5/esp32s3/api-reference/peripherals/pcnt.html) do ESP32-S3, configurando filtragem e decodificação conforme o sinal real. Esses componentes servem como referência de desenvolvimento; escolha versões compatíveis e valide ao integrar.

</details>


## Novos recursos

<h3>v1.5.0&nbsp;
  <img src= 'https://img.shields.io/badge/LATEST-8C9A76?style=flat-square' alt='latest' height='16'>
  <br>
<h6><sub>Nov 30, 2026</sub></h6>
</h3>

- **High Pour · Despejo alto**<br>
  Ao girar o botão continuamente, o bule passa suavemente da posição baixa próxima à xícara para o despejo alto; girar no sentido inverso recolhe o bule.

- **Water & Ripples · Fluxo de água e ondulações**<br>
  Renderização em tempo real do fluxo de chá, gotejamento e ondulações na superfície, com o estado do líquido respondendo às suas ações.

- **Interactive View · Visualização interativa**<br>
  Arraste na tela sensível ao toque para mudar o ângulo de visão e apreciar a cena do chá sob diferentes perspectivas.

- **Water State · Estado do nível de água**<br>
  Preserva o nível atual de água ao alternar entre as cenas de enchimento e de serviço.

## Basic Controls

| Interação                                      | Ação                                         |
| ---------------------------------------------- | -------------------------------------------- |
| Girar o botão · Rotate                         | Controlar o enchimento e o serviço           |
| Continuar girando ao servir · Continue Rotating | Passar do despejo baixo para o despejo alto  |
| Girar ao contrário · Reverse                   | Recolher o bule                              |
| Toque curto no botão · Short Press             | Alternar entre as cenas de enchimento e serviço |
| Tocar na tela · Tap                            | Alternar entre as cenas de enchimento e serviço |
| Arrastar na tela · Drag                        | Alterar o ângulo de observação               |
| Pressionar o botão por ~0,8 s · Long Press     | Redefinir a cena atual                       |
| Manter pressionado na tela · Touch & Hold      | Redefinir a cena atual                       |

Por padrão, o dispositivo inicia na cena de serviço com chá no bule.

## Hardware

### Lista de materiais

| Componente             | Modelo                            |
| ---------------------- | --------------------------------- |
| Placa de desenvolvimento | OSPTEK ESP32-S3-Display Demo V2.0 |
| Tela                   | AM214Q480480LK2                   |
| Placa adaptadora       | ADP-AMOLED-200-QSPI-24P-V2.0      |
| Entrada                | Encoder rotativo com botão        |
| Alimentação            | USB 5V                            |

Esta é a combinação de hardware adotada neste projeto.

### Especificações de hardware

| Especificação        | Detalhes                        |
| -------------------- | ------------------------------- |
| MCU                  | ESP32-S3                        |
| Flash                | 16 MiB                          |
| PSRAM                | 8 MiB Octal PSRAM               |
| Tela                 | AMOLED de 2,14 polegadas        |
| Resolução            | 480 × 480                       |
| Driver de vídeo      | ST7801N                         |
| Interface de vídeo   | QSPI                            |
| Controlador de toque | CST9220                         |
| Entrada              | Encoder rotativo e tela sensível ao toque |

Outras placas de desenvolvimento ESP32-S3 e telas podem exigir adaptação de driver e pinagem.

Consulte [main/main.c](main/main.c) para a configuração dos pinos de hardware.

O botão do encoder usa GPIO45 por padrão e pode ser alterado para GPIO46 em `menuconfig → Tea Ritual hardware`, conforme a fiação real.

## Software

| Dependência       | Versão |
| ----------------- | ------ |
| ESP-IDF           | 5.5.5  |
| LVGL              | 9.4.0  |
| esp_lvgl_adapter  | 0.7.9  |
| CST9220 Component | 0.1.2  |

Consulte [idf_component.yml](main/idf_component.yml) e [dependencies.lock](dependencies.lock) para ver todas as dependências e versões.

### Desempenho

A taxa de quadros medida no dispositivo para a versão atual é de aproximadamente **5,94–8,09 FPS**, variando conforme a cena e a complexidade de renderização.

## Primeiros passos

### 1. Clonar o repositório

Usuários de macOS devem instalar previamente o Git e o Python 3.10–3.13.

```bash
git clone https://github.com/3Rwcolxxxsar/knob-and-tea.git
cd knob-and-tea
```

### 2. Compilar o firmware

Execute o script de compilação fornecido:

```bash
bash build.command
```

A primeira execução requer conexão com a Internet para baixar o ESP-IDF, a cadeia de ferramentas e os componentes relacionados.

Ao final da compilação, o seguinte arquivo será gerado na raiz do projeto:

```text
tea-ritual-v1.5.0-480x480-0x0.bin
```

Este script apenas compila o firmware e não faz a gravação automática no dispositivo.

### 3. Gravar o firmware

Conecte a placa de desenvolvimento ao computador e grave a imagem mesclada completa usando uma ferramenta compatível com ESP32-S3.

| Parâmetro         | Valor                             |
| ----------------- | --------------------------------- |
| Target            | ESP32-S3                          |
| Firmware          | tea-ritual-v1.5.0-480x480-0x0.bin |
| Endereço de flash | 0x0                               |

**Importante:** Este arquivo `.bin` é uma imagem mesclada completa e deve ser gravado no endereço `0x0`, não em `0x10000`.

### 4. Compilar com ESP-IDF

Se você já tiver o ESP-IDF 5.5.5 instalado e ativado, também pode compilar e gravar diretamente com o ESP-IDF:

```bash
idf.py -B build-lvgl -DTEA_BENCHMARK=OFF build
```

Substitua `PORT` pela sua porta serial real:

```bash
idf.py -B build-lvgl -p PORT flash monitor
```

### 5. Aproveite o seu chá

Após concluir a gravação, feche a ferramenta serial e pressione o botão RST / RESET na placa para iniciar.

Em operação normal, o dispositivo precisa apenas de alimentação USB 5V, sem conexão com computador ou rede.

## Estrutura do projeto

```text
knob-and-tea/
├── assets/                  # 项目展示素材
├── components/
│   └── esp_lcd_st7801/      # ST7801 显示驱动
├── main/                    # 主程序与交互动画
├── tests/                   # 电脑端测试
├── tools/                   # 截图、预览与性能测量工具
├── build.command            # macOS 编译脚本
├── capture.command          # 截图相关脚本
├── CMakeLists.txt
├── dependencies.lock
├── partitions.csv
├── sdkconfig
├── sdkconfig.defaults
├── LICENSE-OSPTEK.txt
└── README.md
```

[tests/](tests/) contém 40 testes executados no computador host.

[tools/](tools/) oferece ferramentas para captura de tela do Canvas do dispositivo, medição de desempenho e visualização no computador. O script de captura serial depende de `pyserial` e atualmente funciona em macOS / Linux.

# Roteiro

<details>
<summary><b>Phase 1 — Prototype · 4/4</b></summary> <br>

- [x] Cena básica de chá e animação do bule
- [x] Adaptação de hardware ESP32-S3
- [x] Adaptação do driver de tela AMOLED
- [x] Compilação de firmware e execução no dispositivo

</details>

<details open>
<summary><b>Phase 2 — Interaction · 6/7</b></summary>

- [x] Interação por botão rotativo físico
- [x] Interação por toque na tela
- [x] Efeitos de fluxo de água, gotejamento e ondulações
- [x] Animação de despejo alto
- [x] Gerenciamento do nível de água
- [x] Observação multiângulo e redefinição de cena
- [ ] Transição suave entre as cenas de enchimento e serviço

</details>

<details open>
<summary><b>Phase 3 — Refinement · 0/6</b></summary>

- [ ] Otimizar o desempenho de renderização das animações
- [ ] Aprimorar o movimento e a física dos líquidos
- [ ] Explorar mais utensílios e cenas de cerimônia do chá
- [ ] Projetar um gabinete independente para o dispositivo
- [ ] Explorar efeitos sonoros ambientes e feedback interativo
- [ ] Explorar kit DIY e opções de dispositivo completo
</details>

## Feedback

Sinta-se à vontade para compartilhar sua experiência, relatar bugs ou sugerir novas ideias de interação via [GitHub Issues](https://github.com/3Rwcolxxxsar/knob-and-tea/issues).

Se você montar sua própria versão DIY não comercial, também adoraremos ver seu projeto.

## Agradecimentos

- **Zongze Chen** — Inspiração visual e interativa da obra original Knob and Tea. [Vídeo original](https://www.instagram.com/reel/DerUQ3QOd0v/) · [Arquivo do projeto](https://memorabl.es/work/knob-and-tea)
- **OSPTEK** — Fornecimento dos drivers da tela AMOLED
- **Espressif & LVGL** — Framework de desenvolvimento embarcado e biblioteca gráfica.

Este projeto é uma implementação não oficial inspirada na obra original e não possui colaboração oficial nem endosso do autor original.

</details>

<details open>
<summary><h2>Licença</h2></summary>
Este é um projeto com código-fonte disponível (source-available) para aprendizado pessoal, experimentação e DIY não comercial.

### Software original<br>
O código de software original que o autor do projeto tem o direito de licenciar é distribuído sob a [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0).
Respeitando os termos da licença, aprendizado pessoal, uso não comercial, modificação e compartilhamento são bem-vindos.

### Recursos originais<br>
Imagens originais, materiais de apresentação e documentação licenciáveis pelo autor do projeto estão sob [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), salvo indicação em contrário.

### Materiais de terceiros<br>
Código e componentes de terceiros continuam regidos por suas respectivas licenças.

- Materiais da OSPTEK: [CC BY 4.0](LICENSE-OSPTEK.txt)
- Driver de tela de terceiros: sujeito ao aviso de licença Apache-2.0 nos respectivos arquivos
- Outras dependências: sujeitas às suas respectivas licenças

Vídeos, imagens e outros materiais artísticos de terceiros da obra original não estão incluídos no escopo de relicenciamento deste projeto.

### Uso comercial<br>
Os direitos comerciais sobre as contribuições originais do autor são reservados. É necessária autorização separada para qualquer uso comercial não permitido pelas licenças aplicáveis.

Sem autorização separada, conteúdos originais deste projeto sujeitos a licenças não comerciais não podem ser usados em produtos comerciais, produção em massa, venda de firmware ou outras atividades comerciais além do escopo permitido pelas licenças.
</details>
---


**Made with curiosity, code and a cup of tea.** 🍵
