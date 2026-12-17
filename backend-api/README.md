# PinTip API (`backend-api`)

PinTip(핀팁) 비수탁형 후원 위젯 백엔드 API입니다.  
프로젝트 등록과 온체인 후원 원장(트랜잭션 로그) 기록/조회 기능을 제공합니다.

## Stack
- Java 21
- Spring Boot 3.4.5 (Gradle)
- PostgreSQL (`pintip`)
- Flyway, Spring Data JPA, Validation, springdoc-openapi

## Requirements
- JDK 21+
- PostgreSQL 14+
- Gradle 8+ (또는 로컬 설치된 Gradle)

## Database
기본 설정은 아래 DB를 사용합니다.

- DB name: `pintip`
- URL: `jdbc:postgresql://localhost:5432/pintip`
- USER: `postgres` (환경변수 `DB_USER`/`DB_USERNAME`로 변경 가능)
- PASSWORD: `postgres` (환경변수 `DB_PASSWORD`로 변경 가능)

예시:
```sql
CREATE DATABASE pintip;
```

## Run
```bash
# backend-api 디렉토리에서
gradle bootRun
```

Windows PowerShell:
```powershell
cd backend-api
gradle bootRun
```

기본 포트: `http://localhost:8080`

## API
- `POST /api/v1/projects` - 프로젝트 등록 (한두 줄 소개 + 지갑 주소)
- `GET /api/v1/projects` - 프로젝트 목록 (누적 건수/금액 집계)
- `GET /api/v1/projects/{slug}` - 프로젝트 상세 + 온체인 후원 원장
- `POST /api/v1/projects/{slug}/tips` - 후원 트랜잭션 기록
- `GET /api/v1/projects/{slug}/tips` - 프로젝트 후원 원장 조회
- `GET /api/v1/tips/recent` - 최근 후원 원장 조회

Swagger UI: `http://localhost:8080/swagger-ui.html`

## Environment variables
- `DB_URL` (default: `jdbc:postgresql://localhost:5432/pintip`)
- `DB_USER` / `DB_USERNAME` (default: `postgres`)
- `DB_PASSWORD` (default: `postgres`)
- `PORT` (default: `8080`)
- `CORS_ALLOWED_ORIGINS` (default: `http://localhost:3000`)
- `JWT_SECRET` (기본 개발용 시크릿, 운영 환경에서 반드시 변경)
- `JWT_ACCESS_TOKEN_EXPIRY_SECONDS` (default: `3600`)
- `JWT_REFRESH_TOKEN_EXPIRY_SECONDS` (default: `1209600`)
- `PINTIP_TIMEZONE` (default: `Asia/Seoul`)

## Notes
- PinTip은 자금을 보관하지 않는 비수탁형 모델입니다.
- 이 API는 프로젝트 메타데이터와 온체인 트랜잭션 참조(tx hash, sender, amount, token, network)를 기록/조회합니다.
- 실제 온체인 검증(트랜잭션 영수증 확인)은 다음 단계에서 추가할 수 있습니다.
