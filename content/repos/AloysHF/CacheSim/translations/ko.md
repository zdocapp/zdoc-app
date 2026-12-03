# 캐시 시뮬레이터 (CacheSim)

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

이 프로그램은 대학 시절 《컴퓨터 구조 및 시스템 아키텍처》 프로그래밍 실험 과제로 작성한 것입니다. 졸업한 지 여러 해가 지났지만 여전히 많은 분으로부터 이메일 문의를 받아 간단히 설명을 남깁니다.

이 프로그램은 캐시의 동작 원리를 시뮬레이션하고 trace 파일을 읽어 해당 적중률(hit rate)을 계산합니다. 직접 매핑(Direct Mapped), 완전 연관(Fully Associative), 집합 연관(Set Associative)의 세 가지 매핑 방식을 구현할 수 있으며, 완전 연관 및 집합 연관 방식에서는 무작위(Random)와 LRU 두 가지 교체 정책을 지원합니다. 현재 세 가지 매핑 방식 모두 라이트백(Write-Back) 방식을 사용하지만, 다른 쓰기 정책을 위한 인터페이스가 이미 정의되어 있어 쉽게 확장할 수 있습니다. 프로그램은 비교적 견고하여 일정 범위의 잘못된 입력을 처리할 수 있으며, 사용자에게 비교적 명확한 입력 안내를 제공합니다.

불필요한 코드를 최대한 줄여 1000줄 이내로 유지하려 했습니다. 순수하게 캐시의 동작 원리를 시뮬레이션하기 위한 것이므로 성능은 크게 고려하지 않았습니다. 예를 들어 30만 줄의 메모리 주소 데이터를 읽을 때 완전 연관 방식을 사용하면 시간이 상당히 오래 걸립니다. 여러분이 함께 최적화해 주셔도 좋습니다.

프로그램은 서드파티 의존 라이브러리 없이 표준 C++로 작성되었으며 Windows/Linux/MacOS를 지원합니다. 프로그램에서 `bitset<T>` 와 같은 C++11 표준 클래스를 일부 사용하므로 C++11을 지원하는 컴파일러에서 컴파일해야 하지만, GCC나 VS 같은 주류 컴파일러는 모두 지원합니다. 본 프로그램의 인코딩 방식은 UTF-8입니다.

최종 데이터 결과만 확인하고 싶고 각 데이터의 구체적인 적중 여부에 관심이 없다면 base.h의 `#define NDEBUG // For NDEBUG pattern` 을 유지해 주세요. 그렇지 않으면 프로그램 실행에 매우 오랜 시간이 걸립니다.

이 프로그램에 대한 추가 배경과 설명은 `Materials` 폴더를, 테스트 데이터는 `TestData` 폴더를 참고하세요.

프로그램 내용에 대해 궁금한 점이 있거나(예: 사용자의 컴퓨터에서 정상적으로 컴파일 또는 실행되지 않는 경우) GitHub에 직접 Issue를 등록하고 컴파일 환경과 오류 로그를 첨부해 주세요.

이 프로그램이 요구 사항을 충족하지 않는다고 생각되면 다른 프로그램을 살펴보시기 바랍니다: <http://pages.cs.wisc.edu/~markhill/DineroIV/>

## 빌드 방법

* `cmake -B build`
* `cmake --build build`

## Trace 파일 구하는 방법

* cse240a Project 1: Cache Simulator: <http://cseweb.ucsd.edu/classes/fa07/cse240a/project1.html>
* Intel Pin 기초: <https://www.cnblogs.com/long123king/p/3635408.html>
* Pin 다운로드: <http://software.intel.com/en-us/articles/pintool-downloads>

## 라이선스

* The MIT License (MIT) <http://mit-license.org/>

## 버전 변경 내역

* Version 0.01-0.11: 기본 구조 완성, 직접 매핑 및 라이트백 방식의 캐시 시뮬레이션 구현.
* Version 0.12: 프로그램 구조 최적화, 모든 전역 데이터 변수와 구조체 정의·선언 등을 base.cpp/base.h로 이동, 모든 함수의 정의와 선언을 functions.cpp/functions.h로 이동.
* Version 0.13: 프로그램 대폭 최적화, 프로그램 구조 개선, 다수의 숨겨진 버그 수정, 아직 해결할 시간이 없었던 잠재적 버그가 있을 수 있는 부분을 모두 표시, 디버깅하기 쉽도록 안내 메시지 개선.
* Version 0.14: ※ 완전 연관, 무작위 교체 정책, 라이트백 방식을 올바르게 구현.
* Version 0.15: 프로그램 대폭 최적화, 프로그램 구조 개선. 특히 조건부 컴파일 관련 부분 개선.
* Version 0.16: 가독성을 높이기 위해 일부 변수 이름 변경. 불필요한 파일 일부 삭제.
* Version 0.17: ※ 집합 연관, 무작위 교체 정책, 라이트백 방식을 올바르게 구현.
* Version 0.18: 프로그램 최적화 및 실행 속도 향상.
* Version 0.19: LRU의 기본 프레임워크를 구현했으나 롤백이 발생할 수 있는 심각한 버그 발견.
* Version 0.20: Version 0.19의 심각한 버그 제거 및 일부 중복 코드 삭제.
* Version 0.21: 인코딩을 모두 UTF-8로 설정.
* Version 0.22: 작성자 정보, 종료 메시지 등 불필요한 정보 삭제, 코드 재포맷, 불필요한 `using namespace std;` 삭제.
* Version 0.23: 일부 파일 병합.
* Version 0.30: 최적화.
