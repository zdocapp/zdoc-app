# proxy-manager

[中文](https://github.com/hidu/proxy-manager)   |
[Deutsch](https://zdoc.app/de/hidu/proxy-manager) |
[English](https://zdoc.app/en/hidu/proxy-manager) |
[Español](https://zdoc.app/es/hidu/proxy-manager) |
[français](https://zdoc.app/fr/hidu/proxy-manager) |
[日本語](https://zdoc.app/ja/hidu/proxy-manager) |
[한국어](https://zdoc.app/ko/hidu/proxy-manager) |
[Português](https://zdoc.app/pt/hidu/proxy-manager) |
[Русский](https://zdoc.app/ru/hidu/proxy-manager) 


## 개요
1.  http, https, socks4, socks4a, socks5, shadowsocks 프록시 통합 관리
2.  프록시 사용 가능 여부 자동 확인
3.  외부에 통합된 HTTP/HTTPS 프록시 서비스 제공
4.  외부 프록시 서비스에서 HTTP Basic 인증 지원
5.  API를 통한 프록시 주소 추가 및 사용 가능한 프록시 조회 지원

## 설치
소스에서 설치:
```
go install github.com/hidu/proxy-manager@master
```

또는 [releases 페이지](https://github.com/hidu/proxy-manager/releases) 에서 빌드된 바이너리를 다운로드하세요.

## 구성
### 구성 파일
 프로젝트의 [conf](./conf) 디렉터리 내 구성을 참고하세요.

## 실행
```bash
proxy-manager

or

proxy-manager -conf ./conf/app.yml
```


## 사용법
 1. 고정 프록시 구성을 `conf/proxies.yml` 파일에 추가합니다(재시작할 때마다 로드됨)
 2. `conf/users.yml` 에서 사용자를 구성합니다(관리 페이지 로그인 및 프록시 사용 시 필요) 
 3. 서비스를 시작합니다. 기본 리슨 주소는 `127.0.0.1:8128` 입니다
 4. 브라우저에서 `http://127.0.0.1:8128` 에 접속하면 관리 페이지로 이동할 수 있습니다 

`http://127.0.0.1:8128` 은 관리 페이지와 동시에 HTTP / HTTPS 프록시 기능도 제공합니다.

### HTTP / HTTPS 프록시로 사용하기
예시:
```
# 在 conf/app.yml 中配置了 AuthType="no" （不需要代理认证）时：
curl -x http://127.0.0.1:8128 'https://hidu.github.io/hello.md'
```
또는
```
# 在 conf/app.yml 中配置了 AuthType="basic" 或 "basic_any" （需要代理认证）时：
curl -x http://$name:$psw@127.0.0.1:8128 'https://hidu.github.io/hello.md'
```


### API

#### /query: 일반 서비스로서 요청 전달

```bash
# 发送 GET 请求
curl 'http://$name:$psw@127.0.0.1:8128/query?url=https://hidu.github.io/hello.md

# 发送 POST 请求，并且有设置自定义 Header 以及 Body 
curl 'http://$name:$psw@127.0.0.1:8128/query?method=POST&url=https://hidu.github.io/hello.md&header={"k1":"v1"}' \
  -X POST --data "request body"
```

#### /fetch: 사용 가능한 프록시 서버 하나 반환
```bash
 curl 'http://$name:$psw@127.0.0.1:8128/fetch'
```


#### /add: 프록시 추가
```bash
curl --data "user_name=admin&psw_md5=7bb483729b5a8e26f73e1831cde5b842&proxy=http://10.0.1.9:3128" http://127.0.0.1:8128/add
```

#### /status: 서비스 상태 엔드포인트
```bash
curl http://127.0.0.1:8128/status
```
