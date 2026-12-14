# decamp 위젯 템플릿

[English](README.md) · [위젯 빌더 열기](https://decamp-landing.pages.dev/widget-guide.html?template=pulse#editor) · [템플릿 9개 미리보기](https://decamp-landing.pages.dev/widgets.html)

`widget.json` 파일 하나로 decamp 데스크톱 위젯을 만들고 공유할 수 있습니다. 기본 예제인 [Market pulse](widget.json)는 차트에서 선택한 종목의 가격과 추세, 고가, 저가, 거래량을 보여 줍니다.

## 앱에 바로 설치하기

1. **Markets → Widgets**를 엽니다. 이미 위젯이 있다면 **+**를 누릅니다.
2. **GitHub link or widget JSON** 입력란에 아래 주소를 붙여 넣습니다.

   ```text
   Decampterminal/widget
   ```

3. **Preview**로 내용을 확인한 뒤 **Add widget**을 누릅니다.

저장소 주소를 입력하면 기본 브랜치 맨 위에 있는 [widget.json](widget.json)을 불러옵니다. 다른 예제를 설치할 때는 [서울 세션 예제](https://github.com/Decampterminal/widget/blob/main/examples/seoul.json)처럼 해당 JSON 파일의 GitHub 주소를 붙여 넣으세요. 컴퓨터에 저장한 파일은 **Open file**로 열 수 있습니다.

## 템플릿 고르기

| 템플릿 | 표시 내용 |
| --- | --- |
| [Market pulse](widget.json) | 선택한 종목의 가격, 추세, 고가, 저가, 거래량 |
| [Watchlist](examples/watchlist.json) | JUP, BONK, PYTH의 개별 시세 |
| [World clock](examples/clocks.json) | 서울, 런던, 뉴욕 시각 |
| [Daily ranges](examples/ranges.json) | 세 종목의 시가, 저가, 고가 |
| [Trading sessions](examples/sessions.json) | 선택한 종목의 가격과 도쿄, 뉴욕 시각 |
| [Session checklist](examples/journal.json) | UTC 시계, 메모, 시세 통계 |
| [Seoul session](examples/seoul.json) | 가격, 통계, 서울 시계, 메모 |
| [Volume monitor](examples/volumes.json) | 세 종목의 거래량 |
| [Shift handoff](examples/handoff.json) | 런던과 시카고 시계 사이에 표시하는 메모 |

## 내 위젯 만들기

[위젯 빌더](https://decamp-landing.pages.dev/widget-guide.html#editor)에서 템플릿을 고른 뒤 `id`와 `name`을 바꿉니다. 블록을 편집하고 미리보기를 확인한 뒤 **Save JSON**을 누릅니다. 직접 작성하려면 아래 예제의 `yourname`을 자신만의 영문 소문자 이름으로 바꾸고 `widget.json`으로 저장하세요.

```json
{
  "format": "afterbell.widget/v1",
  "id": "yourname.market-clock",
  "version": "1.0.0",
  "name": "Market clock",
  "blocks": [
    { "type": "quote", "symbol": "active", "trend": true },
    { "type": "clock", "zone": "Asia/Seoul", "label": "Seoul" }
  ]
}
```

`format`은 예제와 똑같이 입력합니다. `id`는 영문 소문자나 숫자로 시작하고, 영문 소문자, 숫자, 마침표, 밑줄, 하이픈을 조합해 최대 64자로 만듭니다. `name`은 한 줄에 최대 48자, 선택 항목인 `description`은 최대 180자입니다.

블록은 표시할 순서대로 1~6개를 넣습니다. UTF-8로 저장하고, 원본과 들여쓰기한 JSON 모두 16 KiB 이내로 맞춥니다.

| 블록 | 설정 방법 |
| --- | --- |
| `quote` | `symbol`에 종목을 지정합니다. `"trend": true`를 넣으면 추세선도 나옵니다. |
| `stats` | `symbol`을 지정하고 `fields`에 `open`, `high`, `low`, `volume` 중 서로 다른 1~3개를 넣습니다. |
| `clock` | `zone`에는 IANA 시간대 이름, `label`에는 한 줄로 된 32자 이내의 이름을 넣습니다. |
| `text` | `text`에 일반 텍스트를 최대 400자까지 넣습니다. 줄을 바꿀 때는 `\n`을 씁니다. |

`symbol`을 `active`로 설정하면 선택한 차트를 따라갑니다. 시작 종목을 정하려면 `JUP`, `BONK`, `PYTH` 중 하나를 쓰세요. [JSON 스키마](widget.schema.json)에서 파일 구조를 확인할 수 있습니다. AI로 초안을 만들 때는 [프롬프트 예제](prompt.txt)를 활용하세요. 비밀번호, 개인 키, API 키, 비공개 메모는 프롬프트나 공개 파일에 넣지 마세요.

## 파일과 업데이트 검증하기

이 저장소를 다운로드하거나 복제하고, Node.js 22 이상에서 저장소 폴더를 열어 아래 명령을 실행합니다. [검증 도구](check-widget.mjs)는 추가 패키지 설치 없이 오프라인에서 동작합니다.

```sh
node check-widget.mjs widget.json
node check-widget.mjs examples/seoul-next.json examples/seoul.json
```

첫 번째 명령은 기본 예제를 검사합니다. 두 번째 명령은 새 파일과 이전 파일을 순서대로 받아 ID가 같고 버전이 높아졌는지 확인합니다. [서울 세션 1.0.1](examples/seoul-next.json)에는 기존 서울 시계 옆에 뉴욕 시계가 추가됐습니다. 검사에 실패하면 이유가 표시되고 종료 코드 1을 반환합니다.

## GitHub로 공유하고 업데이트하기

1. [GitHub에 공개 저장소를 만들고](https://github.com/new) 그 안의 최상위 경로에 직접 만든 `widget.json`을 올립니다. 공개 전에 민감한 내용이 없는지 확인하세요.
2. 다른 사용자에게 `소유자/저장소명` 형식으로 주소를 공유합니다. 받는 사람은 앱에서 미리보고 설치할 수 있습니다.
3. 업데이트를 배포할 때는 파일 경로와 ID를 유지하고 버전을 `1.0.0`에서 `1.0.1`처럼 올립니다.
4. GitHub에서 설치한 사용자는 **••• → Check update**에서 변경 사항을 확인하고 **Update widget**을 누릅니다. 로컬 파일로 설치한 경우 **Open file**로 새 버전을 엽니다.

다른 출처에서 설치한 위젯과 ID가 겹친다면 직접 만든 사본에는 새 ID를 지정하세요. 자세한 내용은 [공유 가이드](https://decamp-landing.pages.dev/widget-guide.html#sharing)를 참고하세요.
