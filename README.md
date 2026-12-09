<h1 align="center">
  <a href="https://genindex.kr/"><img src="https://raw.githubusercontent.com/MZ-DYNK/genindex-contents-maker/main/.github/assets/contents-maker.webp" alt="GENINDEX Contents Maker" width="100%"></a>
</h1>

<p align="center">
  <strong>내 사이트를 위한 콘텐츠 원고와 이미지 자동화 Skill</strong><br>
  웹사이트 주소와 원하는 편수를 알려주세요. Codex가 독자의 검색 질문을 조사하고 원고와 이미지를 Markdown으로 묶어 드립니다.
</p>

<p align="center">
  <a href="#codex에서-시작하기"><strong>빠른 시작</strong></a> ·
  <a href="#썸네일-미리보기">썸네일</a> ·
  <a href="https://www.npmjs.com/package/genindex-contents-maker/v/1.0.1">npm v1.0.1</a> ·
  <a href="https://genindex.kr/">genindex.kr ↗</a>
</p>

## Codex에서 시작하기

**웹 검색과 이미지 생성을 함께 쓸 수 있는 Codex 환경을 권장합니다.** 글을 저장할 프로젝트를 열고 아래 두 요청을 차례로 보내세요.

**1. 프로젝트에 스킬 설치하기**

```text
https://github.com/MZ-DYNK/genindex-contents-maker 에 있는 스킬을 이 프로젝트에 설치해 주세요.
저장소 루트의 SKILL.md와 references, assets, scripts 폴더를
.agents/skills/genindex-contents-maker/ 아래에 복사해 주세요.
```

**2. 첫 원고 요청하기**

```text
$genindex-contents-maker https://example.org 기준으로 콘텐츠 4편을 만들어 주세요.
처음 구매를 고민하는 독자가 자주 묻는 질문을 골라 주세요.
```

주소와 편수는 내 사이트에 맞게 바꾸세요. 독자층, 언어, 브랜드 색상이 정해져 있다면 함께 알려주세요. [Codex 스킬 사용 안내](https://developers.openai.com/codex/skills/)

<details>
<summary><strong>터미널에서 npm으로 설치하기</strong></summary>

프로젝트 루트에서 실행하세요. 마지막 명령은 설치 폴더를 새로 만들었을 때 압축을 풉니다.

```sh
npm pack genindex-contents-maker@1.0.1
mkdir -p .agents/skills
mkdir .agents/skills/genindex-contents-maker && tar -xzf genindex-contents-maker-1.0.1.tgz -C .agents/skills/genindex-contents-maker --strip-components=1
```

</details>

## 썸네일 미리보기

같은 ‘구독 결제’ 주제를 세 가지 스타일로 표현한 예시입니다. 마음에 드는 구성을 고르면, 글마다 소재를 바꾸고 사이트의 브랜드 색상을 반영합니다.

| A · 중앙 3D | B · 제목 중심 | C · 2D 일러스트 |
| :---: | :---: | :---: |
| ![밝은 배경 중앙에 놓인 입체 지갑과 카드](https://raw.githubusercontent.com/MZ-DYNK/genindex-contents-maker/main/assets/cover-object-3d.webp) | ![왼쪽의 한글 제목과 오른쪽의 결제 소품](https://raw.githubusercontent.com/MZ-DYNK/genindex-contents-maker/main/assets/cover-editorial-title.webp) | ![평면 조명 아래 카드와 영수증을 겹친 일러스트](https://raw.githubusercontent.com/MZ-DYNK/genindex-contents-maker/main/assets/cover-spotlight-2d.webp) |
| 주제를 한눈에 보여 주는 입체 오브젝트 | 제목이 먼저 읽히는 가이드·체크리스트 | 상황을 도형과 빛으로 표현하는 평면 일러스트 |


## 콘텐츠 생성 프로세스

- **주제 선정&제목 작성** — 사이트의 기존 글과 독자의 질문을 먼저 살핀 뒤, Google Trends의 상대 관심도와 관련 검색어를 참고합니다. 한국 시장은 네이버 데이터랩도 활용합니다. 연도가 판단에 영향을 주는 주제에는 적용 시점과 근거를 함께 적습니다.
- **근거와 실무 사례 위주의 본문 작성** — 한국어 원고는 약 3,000자가 기본입니다. 첫 문단에서 질문에 답하고, 독자가 따라 할 사례와 결과를 확인할 기준을 담습니다. 수치나 제도를 설명하는 문장 가까이에 원출처를 연결합니다.
- **썸네일과 본문 사진 생성** — 선택한 스타일의 썸네일 한 장과, 사례의 작업 장면을 보여 주는 스톡 사진풍 본문 이미지 한 장을 기본으로 제공합니다. 생성한 사진은 캡션에 표시합니다.

ZIP을 풀면 글마다 `index.md`와 `images/`가 같은 폴더에 있어 Markdown에서 이미지를 볼 수 있습니다. **배포 채널 연결과 게시 작업은 사용자가 진행합니다.**

> [!NOTE]
> **Codex 외의 환경에서 사용한다면** [스킬 지침](https://github.com/MZ-DYNK/genindex-contents-maker/blob/main/SKILL.md)을 에이전트에 제공하고 웹 접근과 이미지 생성 기능을 확인하세요. 이미지 생성 도구가 없는 환경에서는 썸네일과 본문 사진을 만들기 위해 별도 이미지 생성 API가 필요할 수 있습니다. 연결 전에는 원고와 이미지 제작 지시문을 먼저 받을 수 있습니다. [OpenAI 이미지 생성 API 안내](https://developers.openai.com/api/docs/guides/image-generation)


## GENINDEX

<a href="https://genindex.kr/">
  <picture>
    <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/MZ-DYNK/genindex-contents-maker/main/.github/assets/genindex-intro-mobile.webp">
    <img src="https://raw.githubusercontent.com/MZ-DYNK/genindex-contents-maker/main/.github/assets/genindex-intro.webp" width="100%" alt="GENINDEX. AI는 우리 웹사이트를 얼마나 잘 읽을까요? 기업 공식 웹사이트의 AI 대응 수준을 점수와 등급으로 공개합니다. GENINDEX에서 지금 확인하기.">
  </picture>
</a>

---

<p align="center">이 스킬이 도움이 됐다면 저장소 오른쪽 위의 <strong>Star</strong>를 눌러 주세요.</p>

<p align="center">
  <a name="github-스타" href="https://github.com/MZ-DYNK/genindex-contents-maker"><img src="https://img.shields.io/github/stars/MZ-DYNK/genindex-contents-maker?style=social" alt="GitHub 스타 수와 저장소 바로가기"></a>
</p>

<p align="center">
  <a href="https://www.star-history.com/?repos=MZ-DYNK%2Fgenindex-contents-maker&amp;type=date&amp;legend=top-left">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=MZ-DYNK/genindex-contents-maker&amp;type=date&amp;legend=top-left&amp;theme=dark">
      <img src="https://api.star-history.com/chart?repos=MZ-DYNK/genindex-contents-maker&amp;type=date&amp;legend=top-left" alt="GENINDEX Contents Maker의 날짜별 GitHub 스타 수 추이" width="720">
    </picture>
  </a>
</p>
