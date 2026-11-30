# Cache Simulator (CacheSim)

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

This program was a programming lab assignment for the university course "Computer Organization and System Architecture". Although I graduated many years ago, I still receive many emails asking about it, so here is a brief description.

The program simulates how a Cache works and obtains the corresponding hit rate by reading trace files. It supports three mapping modes: direct-mapped, fully associative, and set-associative, with both random and LRU replacement policies implemented for fully associative and set-associative caches. Currently, all three mapping modes use the write-back policy, though interfaces for other write policies have already been defined for easy extension. The program is relatively robust, can handle a certain range of invalid inputs, and provides clear prompts to guide user input.

I tried to trim unnecessary code as much as possible to keep it under 1,000 lines. Because it is purely intended to simulate how a Cache works, performance was not a major focus—for example, reading 300,000 lines of memory address data with a fully associative cache takes quite a long time. Feel free to help optimize it.

The program is written in standard C++ with no third-party dependencies and supports Windows/Linux/MacOS. It uses some C++11 standard classes such as `bitset<T>`, so it must be compiled with a compiler that supports C++11, which mainstream compilers like GCC and VS already support. The encoding of this program is UTF-8.

If you only want to view the final data results and do not care about the hit status of each individual entry, please keep `#define NDEBUG // For NDEBUG pattern` in base.h; otherwise, the program will take a very long time to run.

For more background and explanations about this program, please refer to the `Materials` folder, and for test data, please refer to the `TestData` folder.

If you have any questions about the program, such as being unable to compile or run it properly on your machine, you can directly submit an issue on GitHub along with your compilation environment and error logs.

If you feel this program does not meet your requirements, you can check out another program: <http://pages.cs.wisc.edu/~markhill/DineroIV/>

## How to Build

* `cmake -B build`
* `cmake --build build`

## How to Obtain Trace Files

* cse240a Project 1: Cache Simulator: <http://cseweb.ucsd.edu/classes/fa07/cse240a/project1.html>
* Intel Pin Basics: <https://www.cnblogs.com/long123king/p/3635408.html>
* Pin Download: <http://software.intel.com/en-us/articles/pintool-downloads>

## License

* The MIT License (MIT) <http://mit-license.org/>

## Version History

* Version 0.01-0.11: Completed basic structure, enabling direct-mapped, write-back Cache simulation.
* Version 0.12: Optimized program structure by moving all global data variables, struct definitions/declarations, etc. into base.cpp/base.h; moved all function definitions and declarations into functions.cpp/functions.h.
* Version 0.13: Significantly optimized the program, improved program structure, fixed numerous hidden bugs, and marked all remaining areas that might contain known hidden bugs that I have not had time to resolve yet; improved prompt messages for easier debugging.
* Version 0.14: ※ Correctly implements fully associative mapping, random replacement policy, and write-back.
* Version 0.15: Significantly optimized the program and improved program structure, especially regarding conditional compilation.
* Version 0.16: Renamed some variables to make them easier to read. Deleted some unused files.
* Version 0.17: ※ Correctly implements set-associative mapping, random replacement policy, and write-back.
* Version 0.18: Optimized the program and sped up execution.
* Version 0.19: Implemented the basic framework for LRU, but discovered a serious bug that may require rollback.
* Version 0.20: Fixed the serious bug in Version 0.19 and removed some redundant code.
* Version 0.21: Set all file encodings to UTF-8.
* Version 0.22: Removed unnecessary information such as author info and exit messages; reformatted code; removed unnecessary `using namespace std;`.
* Version 0.23: Merged some files.
* Version 0.30: Optimization.
