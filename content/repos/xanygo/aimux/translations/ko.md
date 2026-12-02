# aimux API Gateway

<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://github.com/xanygo/aimux) |
[Deutsch](https://zdoc.app/de/xanygo/aimux) |
[English](https://zdoc.app/en/xanygo/aimux) |
[Español](https://zdoc.app/es/xanygo/aimux) |
[français](https://zdoc.app/fr/xanygo/aimux) |
[日本語](https://zdoc.app/ja/xanygo/aimux) |
[한국어](https://zdoc.app/ko/xanygo/aimux) |
[Português](https://zdoc.app/pt/xanygo/aimux) |
[Русский](https://zdoc.app/ru/xanygo/aimux) 

외부 의존성의 API와 APIKey를 관리합니다.
데이터는 암호화 저장되어 구성 파일이나 환경 변수에 평문 APIKey를 저장하지 않습니다.
`aimux` 사용 후 `openclaw.json` 또는 환경 변수에 저장되는 것은 `aimux`가 할당한 APIKey이므로 유출되어도 영향이 없습니다.

![功能介绍](https://github.com/user-attachments/assets/8b015708-2d24-4f02-aed0-dec31e6c3f17)

## 1. 기능
 
- **쉬움**: 웹 폼 관리 페이지 제공
- **크로스플랫폼**: Go로 작성, Windows/Linux/macOS 등 지원
- **보안**: 데이터 암호화 저장
- **저장**: 로컬 파일 시스템 또는 Redis
- **실용적**: 하나의 API로 여러 downstream 및 모델 가중 라운드로빈
- **관찰 가능**: RPC Dump로 요청/응답 데이터(비식별화)를 로그 디렉터리에 저장


## 2. 설치

### 2.1 docker-compose 사용
[docker-compose.yml](./docker-compose.yml)을 다운로드하고 계정과 비밀번호를 수정한 뒤 같은 디렉터리에 `data`, `log` 디렉터리를 만들고 사용
```
docker compose up
```
하여 시작합니다. 관리 페이지는 `http://127.0.0.1:8201/admin/` , API 주소 접두사는 `http://127.0.0.1:8200/` 입니다.

### 2.2 go install 사용
```
go install github.com/xanygo/aimux@master
```
[app.yml](./conf/app.yml)을 `/home/work/aimux/conf` 디렉터리에 두고 계정과 비밀번호를 수정합니다.
```bash
cd /home/work/aimux
aimux
```


### 2.2 바이너리 다운로드
빌드된 바이너리를 [releases 페이지](https://github.com/xanygo/aimux/releases)에서 다운로드합니다. 설정 및 실행은 위와 동일합니다.
