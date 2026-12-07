# genindex-blog-maker

웹사이트 주소와 원하는 글 수를 주면 사이트의 독자가 검색하는 질문을 조사하고, 질문마다 블로그 원고 한 편을 만듭니다. 각 글은 출처, 실무 사례, 결과를 확인하는 기준, 썸네일과 본문 사진을 갖춘 Markdown 파일로 전달합니다.

**Codex 사용을 권장합니다.** 웹 검색과 이미지 생성 도구를 사용할 수 있는 Codex 환경에서는 주제 조사부터 이미지가 포함된 ZIP 제작까지 같은 대화에서 진행할 수 있습니다.

## Codex에서 시작하기

글을 저장할 프로젝트를 Codex에서 열고 다음 문장을 보내세요.

> https://github.com/MZ-DYNK/genindex-contents-maker 에 있는 스킬을 이 프로젝트에 설치해 주세요. 저장소 루트의 SKILL.md와 references, assets, scripts 폴더를 .agents/skills/genindex-blog-maker/ 아래에 복사해 주세요.

설치한 뒤 아래 예시에서 주소와 편수만 바꿔 요청하세요. 독자, 언어, 브랜드 색상은 원할 때 함께 지정할 수 있습니다. [Codex 스킬 사용 안내](https://developers.openai.com/codex/skills/)

> $genindex-blog-maker https://example.org 기준으로 블로그 글 4편을 만들어 주세요. 처음 구매를 고민하는 독자가 자주 묻는 질문을 골라 주세요.

### npm으로 설치하기

터미널을 선호한다면 프로젝트 루트에서 아래 명령을 실행하세요. 마지막 줄은 새 설치 폴더를 만들었을 때만 압축을 풉니다.

```sh
npm pack genindex-blog-maker@1.0.0
mkdir -p .agents/skills
mkdir .agents/skills/genindex-blog-maker && tar -xzf genindex-blog-maker-1.0.0.tgz -C .agents/skills/genindex-blog-maker --strip-components=1
```

## 어떤 콘텐츠를 받나요?

- **주제와 제목**은 사이트의 기존 글, Google Trends의 상대 관심도, 관련 검색 질문을 보고 고릅니다. 한국 시장에서는 네이버 데이터랩도 활용할 수 있습니다. 연도가 독자의 판단에 영향을 줄 때는 제목과 본문에 연도·적용일·근거를 함께 적습니다.
- **한국어 원고**는 편당 약 3,000자를 기본으로 합니다. 도입에서 독자의 질문에 답하고, 각 글에 실무 사례와 확인 절차를 담습니다. 수치나 제도를 설명하는 문장 가까이에 원출처를 연결합니다.
- **이미지**는 편마다 브랜드 색상을 반영한 썸네일과 사례를 보여 주는 스톡 사진풍 본문 이미지 1장을 기본으로 합니다. 생성한 사진은 캡션에 표시합니다.

| A · 중앙 3D 오브젝트 | B · 제목 중심 에디토리얼 | C · 2D 스포트라이트 |
| --- | --- | --- |
| ![밝은 배경에 지갑과 카드를 배치한 입체 썸네일](assets/cover-object-3d.webp) | ![한글 제목과 결제 소품을 나란히 놓은 썸네일](assets/cover-editorial-title.webp) | ![평면 조명 아래 카드와 영수증을 겹친 일러스트](assets/cover-spotlight-2d.webp) |

결과 ZIP에는 글별로 `index.md`와 `images/` 폴더가 들어갑니다. 함께 압축을 풀면 Markdown에서 이미지를 볼 수 있습니다. **배포 채널 연결과 게시 작업은 사용자가 진행합니다.**

## Codex 외의 환경에서 사용하기

다른 AI 에이전트에서도 [스킬 지침](SKILL.md)을 읽어 작업할 수 있습니다. 검색 수요를 조사하려면 웹 접근이 필요합니다. **이미지 생성 도구가 없는 환경에서는 썸네일과 본문 사진을 만들기 위해 별도의 이미지 생성 API를 연결해야 할 수 있습니다.** 예를 들어 OpenAI Image API를 사용할 수 있으며, 인증과 이용 요금은 선택한 서비스의 조건을 따릅니다. 이미지 도구를 연결하기 전에는 원고와 글별 이미지 제작 지시문을 먼저 받을 수 있습니다. [OpenAI 이미지 생성 API 안내](https://developers.openai.com/api/docs/guides/image-generation)
