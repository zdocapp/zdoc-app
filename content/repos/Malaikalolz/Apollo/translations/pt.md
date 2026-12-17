#  <p align="center"> Apollo </p>

<p align="center"> Um pet digital que você alimenta concluindo seus puzzles ou sequências diárias, com um gerenciamento web melhor. Adicione sequências como Wordle, Connections ou Krillion com um link e um horário de lançamento, marque-as como concluídas e mantenha o Apollo feliz. </p>

<div align="center">
<a href="https://apollostreak.netlify.app"> 
<img src="https://img.shields.io/badge/%F0%9F%9A%80-Website-orange" alt="Site"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/Malaikalolz/Apollo?color=orange" alt="Último commit"> 
</a> 
 <a href="https://github.com/stars/Malaikalolz/Apollo/"> 
<img src="https://img.shields.io/github/stars/Malaikalolz/Apollo?color=orange" alt="Estrelas no GitHub"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/network/members"> 
<img src="https://img.shields.io/github/forks/Malaikalolz/Apollo?color=orange" alt="Forks no GitHub"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/Malaikalolz/HISOL?color=yellow" alt="Licença"> 
</a>
</div>
<div align="center">
<a href="https://zdoc.app/de/Malaikalolz/Apollo">Deutsch</a> | 
  <a href="https://zdoc.app/es/Malaikalolz/Apollo">Español</a> | 
  <a href="https://zdoc.app/fr/Malaikalolz/Apollo">Français</a> | 
  <a href="https://zdoc.app/ja/Malaikalolz/Apollo">日本語</a> | 
  <a href="https://zdoc.app/ko/Malaikalolz/Apollo">한국어</a> | 
  <a href="https://zdoc.app/pt/Malaikalolz/Apollo">Português</a> | 
  <a href="https://zdoc.app/ru/Malaikalolz/Apollo">Русский</a> | 
  <a href="https://zdoc.app/zh/Malaikalolz/Apollo">中文</a>
</div>
<p align="center">
  <img src="https://github.com/user-attachments/assets/c63d6eb3-db8f-47d7-8122-483fe5992056" width="250" alt="Logotipo">
</p>
</div>
</div>

</div>


## 📜 Introdução

O Apollo é o seu gerenciador de sequências diárias que funciona como um pet web de sequências, facilmente acessível. Você pode adicionar qualquer link a qualquer sequência, e o Apollo vai lembrar você todos os dias, então não precisa abrir vários navegadores nem manter uma pasta de favoritos com todas as suas sequências. O Apollo está mudando as manhãs de universitários e estudantes ao ser alimentado diariamente. Há uma seção de atividade dedicada que mostra quantas sequências você concluiu.

1. Adapta-se ao fuso horário do usuário e ao horário de reinício
2. Acompanha suas sequências
3. Um pet de fogo fofo e simpático, como um vizinho

</div>
</div>

## 🔎 Filosofia
Acreditamos que você não deveria ter 20 abas abertas ou salvas nos favoritos todos os dias só para saber onde estão suas sequências; o Apollo é um gerenciador eficiente de tarefas/sequências que faz o trabalho principal de guardar suas sequências em um único lugar, sem nunca precisar daqueles sites que reúnem "todos os jogos diários", mas não são personalizáveis para você.
</div>
</div>
</div>

## 🎚️ Recursos
- Adicione qualquer sequência com um link, além de uma contagem regressiva ao vivo até o próximo puzzle
- Barra de felicidade e humores: o Apollo fica com fome, triste ou bravo quando as sequências não são feitas, e dorme ou relaxa quando tudo está concluído
- Personagem SVG articulado: pisca, boceja, coça a cabeça, usa o celular, passeia pela página, conta piadas e mostra balões de sonho
- Recordes de melhores sequências e uma grade de atividade laranja no estilo GitHub (com meses e dias da semana rotulados)
- Botão "Pick a Streak", Apollo arrastável e chuva de fogo com guarda-chuva quando tudo está concluído
- Interruptor de luz na parede para o modo claro/escuro, ao qual o Apollo reage
- Links e nomes duplicados são bloqueados; tudo é salvo no navegador (localStorage)
</div>
</div>
</div>


</div>

## 🔥 Acesse o Apollo

Acesse o Apollo pelo link abaixo 👉 <a href="https://apollostreak.netlify.app/">Acesse o site ao vivo aqui</a>
</div>

## 🗺️ Roadmap
>Lembre-se de que nada disso é oficial, são apenas possibilidades
</div>

Se o Apollo se popularizar, começará a receber novas implementações, como mudanças de cor conforme a duração da sequência. O Apollo terá roupas e acessórios personalizáveis. Também há reações ajustadas ao clima planejadas para o futuro, além de mais piadas. Novas versões do logotipo do Apollo também estão sendo consideradas.

## 🧶 Mascote (Apollo)
<div>
<img src="https://github.com/user-attachments/assets/b9e3b7d1-1d4c-4b0d-944a-fe6c8ba774ff" width="250">
</div>

>Escolhemos o Apollo porque ele é quem melhor personifica uma sequência como um pet de fogo; o Apollo tem mais de 400 animações de espera e animações escondidas se você ficar tempo suficiente.



</div>

## Arquivos
| Arquivo | Linguagem | O que contém |
| --- | --- | --- |
| `index.html` | HTML + SVG inline | Estrutura da página e o desenho do Apollo |
| `style.css` | CSS | Layout, modo escuro, animações |
| `app.js` | JavaScript | Lógica das sequências, humores, falas, passeio, salvamento |
| `images/` | WebP | Logotipos para os modos claro e escuro |
| `tests/run.js` | Node.js | Testes em navegador simulado (jsdom) |


</div>
</div>
</div>

## 🧪 Testes
```
npm install
npm test
```
A suíte carrega a página em um navegador simulado com um relógio falso e verifica o bloqueio de duplicados, a contagem de sequências ao longo dos dias, o humor conforme a hora do dia, o estado de virada de noite, a chuva de fogo, o Pick a Streak, o arrastar, acordar o Apollo, o modo escuro e longos períodos de espera. Ela verifica a lógica, não a aparência, então abra a página em um navegador real mesmo assim.



</div>

## 📝 Licença 

Este projeto está licenciado sob a licença [MIT](https://choosealicense.com/licenses/mit/).