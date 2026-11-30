# Simulador de Cache (CacheSim)

[![Build and Release](https://github.com/jiangxincode/CacheSim/actions/workflows/BuildAndRelease.yml/badge.svg)](https://github.com/jiangxincode/CacheSim/actions/workflows/BuildAndRelease.yml)

[Deutsch](https://zdoc.app/de/jiangxincode/CacheSim) | 
[English](https://zdoc.app/en/jiangxincode/CacheSim) | 
[Español](https://zdoc.app/es/jiangxincode/CacheSim) | 
[français](https://zdoc.app/fr/jiangxincode/CacheSim) | 
[日本語](https://zdoc.app/ja/jiangxincode/CacheSim) | 
[한국어](https://zdoc.app/ko/jiangxincode/CacheSim) | 
[Português](https://zdoc.app/pt/jiangxincode/CacheSim) | 
[Русский](https://zdoc.app/ru/jiangxincode/CacheSim) | 
[中文](https://zdoc.app/zh/jiangxincode/CacheSim)

Este programa foi um projeto de laboratório de programação da disciplina universitária «Organização de Computadores e Arquitetura de Sistemas». Embora eu já tenha me formado há muitos anos, ainda recebo muitos e-mails com dúvidas sobre ele, então deixo aqui uma breve descrição.

O programa simula o funcionamento da cache e obtém a taxa de acertos correspondente lendo arquivos trace. Ele suporta três modos de mapeamento: mapeamento direto, totalmente associativo e associativo por conjuntos, com as políticas de substituição aleatória e LRU implementadas para os modos totalmente associativo e associativo por conjuntos. Atualmente, os três modos de mapeamento usam a política write-back, mas já existem interfaces definidas para outras políticas de escrita, facilitando a extensão. O programa é relativamente robusto, aceita certa margem de entradas incorretas e exibe orientações claras ao usuário.

Procurei reduzir ao máximo o código desnecessário, mantendo-o abaixo de 1000 linhas. Como serve puramente para simular o funcionamento da cache, não dei muita atenção ao desempenho; por exemplo, ler 300 mil linhas de dados de endereços de memória no modo totalmente associativo ainda leva bastante tempo. Fiquem à vontade para ajudar a otimizá-lo.

O programa é escrito em C++ padrão, sem bibliotecas de terceiros, e oferece suporte a Windows/Linux/MacOS. Ele utiliza algumas classes do padrão C++11, como `bitset<T>`, portanto deve ser compilado em um compilador com suporte a C++11, o que compiladores populares como GCC e VS já suportam. A codificação deste programa é UTF-8.

Se você quiser apenas ver os resultados finais dos dados e não se importar com o status de acerto específico de cada entrada, mantenha `#define NDEBUG // For NDEBUG pattern` em base.h; caso contrário, o programa levará muito tempo para ser executado.

Para mais contexto e explicações sobre este programa, consulte a pasta `Materials`, e para dados de teste, consulte a pasta `TestData`.

Se tiver dúvidas sobre o conteúdo do programa, como não conseguir compilar ou executar normalmente em sua máquina, você pode abrir diretamente uma issue no GitHub anexando seu ambiente de compilação e os logs de erro.

Se achar que este programa não atende às suas necessidades, você pode conferir outro programa: <http://pages.cs.wisc.edu/~markhill/DineroIV/>

## Como compilar

* `cmake -B build`
* `cmake --build build`

## Como obter arquivos Trace

* cse240a Project 1: Cache Simulator: <http://cseweb.ucsd.edu/classes/fa07/cse240a/project1.html>
* Fundamentos do Intel Pin: <https://www.cnblogs.com/long123king/p/3635408.html>
* Download do Pin: <http://software.intel.com/en-us/articles/pintool-downloads>

## Licença

* The MIT License (MIT) <http://mit-license.org/>

## Histórico de versões

* Version 0.01-0.11: Estrutura básica concluída, permitindo simulação de cache com mapeamento direto e write-back.
* Version 0.12: Estrutura do programa otimizada; todas as variáveis de dados globais, definições e declarações de estruturas etc. foram movidas para base.cpp/base.h; todas as definições e declarações de funções foram movidas para functions.cpp/functions.h.
* Version 0.13: Programa amplamente otimizado, estrutura aprimorada, vários bugs ocultos corrigidos e todas as partes com possíveis bugs ocultos conhecidos que ainda não houve tempo de resolver marcadas; mensagens de aviso aprimoradas para facilitar a depuração.
* Version 0.14: ※ Implementa corretamente mapeamento totalmente associativo, política de substituição aleatória e write-back.
* Version 0.15: Programa amplamente otimizado e estrutura aprimorada, especialmente na parte de compilação condicional.
* Version 0.16: Algumas variáveis foram renomeadas para melhorar a legibilidade. Alguns arquivos inúteis foram removidos.
* Version 0.17: ※ Implementa corretamente mapeamento associativo por conjuntos, política de substituição aleatória e write-back.
* Version 0.18: Programa otimizado e velocidade de execução acelerada.
* Version 0.19: Estrutura básica do LRU implementada, mas foi descoberto um bug grave que pode exigir reversão.
* Version 0.20: Bug grave da Version 0.19 corrigido e parte do código redundante removida.
* Version 0.21: Codificação toda definida para UTF-8.
* Version 0.22: Informações desnecessárias removidas, como informações do autor e mensagens de saída; código reformatado; `using namespace std;` desnecessário removido.
* Version 0.23: Mesclagem de alguns arquivos.
* Version 0.30: Otimização.
