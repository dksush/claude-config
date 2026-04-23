#!/usr/bin/env bun
/**
 * Claude Code Keyword Detector Hook (UserPromptSubmit)
 * Adapted from oh-my-agent (https://github.com/first-fluke/oh-my-agent)
 *
 * 사용자 프롬프트에서 키워드를 감지해 적절한 커맨드를 컨텍스트로 주입합니다.
 *
 * stdin : JSON  — { prompt, sessionId, hook_event_name }
 * stdout: JSON  — { additionalContext: "..." }
 * exit 0 = always allow
 */

import { readFileSync } from "node:fs";

interface HookInput {
  prompt?: string;
  sessionId?: string;
  hook_event_name?: string;
}

function readStdin(): HookInput {
  try {
    return JSON.parse(readFileSync("/dev/stdin", "utf-8"));
  } catch {
    return {};
  }
}

// ── Keyword Definitions ───────────────────────────────────────

interface CommandTrigger {
  command: string;
  description: string;
  keywords: string[];
}

const TRIGGERS: CommandTrigger[] = [
  {
    command: "/research",
    description: "아이디어 발산 리서치",
    keywords: [
      // ko
      "아이디어", "뭘 만들까", "뭘 만들지", "사이드프로젝트", "사이드 프로젝트",
      "리서치", "리서치해줘", "조사해줘", "알아봐줘", "찾아봐줘",
      "어떤 게 좋을까", "뭐가 좋을까", "어떤 걸 만들까",
      // en
      "research", "side project", "brainstorm", "what should i build",
    ],
  },
  {
    command: "/idea-refine",
    description: "아이디어 → 실행 가능한 개념으로 정제",
    keywords: [
      // ko
      "구체화", "정제해줘", "다듬어줘", "발전시켜줘", "아이디어 발전",
      "이 아이디어", "아이디어를 구체", "더 구체적으로",
      // en
      "refine", "flesh out", "elaborate", "develop this idea",
    ],
  },
  {
    command: "/council",
    description: "다관점 기획 검토",
    keywords: [
      // ko
      "기획 검토", "다관점", "피드백 줘", "어떻게 생각해", "의견 줘",
      "검토해줘", "리뷰해줘", "다양한 시각", "여러 관점",
      "pm 입장", "사용자 입장", "비즈니스 관점",
      // en
      "council", "multiple perspectives", "review this plan", "get feedback",
    ],
  },
  {
    command: "/spec-driven",
    description: "개발 착수 전 스펙·경계 설정",
    keywords: [
      // ko
      "스펙", "경계 정해줘", "범위 정해줘", "요구사항", "착수 전",
      "시작하기 전", "먼저 정의", "뭘 만들건지", "어디까지",
      // en
      "spec", "specification", "scope", "define requirements", "before we start",
    ],
  },
  {
    command: "/recap",
    description: "오늘 작업 요약",
    keywords: [
      // ko
      "오늘 뭐 했지", "오늘 한 것", "오늘 작업", "작업 정리",
      "회고", "일일 요약", "주간 요약", "이번 주 뭐 했지",
      "recap", "요약해줘", "정리해줘",
      // en
      "recap", "what did i do", "daily summary", "weekly summary",
    ],
  },
  {
    command: "/dev",
    description: "개발 워크플로우 (요구사항 검증 → 승인 → 구현 → QA)",
    keywords: [
      // ko
      "만들어줘", "구현해줘", "기능 추가", "새로 만들", "개발해줘",
      "추가해줘", "새 기능", "새 페이지", "새 api", "새 컴포넌트",
      "작성해줘", "코딩해줘", "수정해줘", "변경해줘",
      // en
      "implement", "build this", "create feature", "add feature", "develop",
    ],
  },
];

// ── Main ──────────────────────────────────────────────────────

function main() {
  const input = readStdin();
  const prompt = (input.prompt || "").toLowerCase();

  if (!prompt) {
    process.exit(0);
  }

  // 매칭된 커맨드 찾기
  for (const trigger of TRIGGERS) {
    const matched = trigger.keywords.some((kw) =>
      prompt.includes(kw.toLowerCase())
    );

    if (matched) {
      const context = `
[Keyword Detector] 사용자 프롬프트에서 "${trigger.command}" 패턴이 감지되었습니다.

아래 커맨드가 이 상황에 적합합니다:
- **${trigger.command}**: ${trigger.description}

사용자에게 이 커맨드를 **먼저 제안**하고, 동의하면 실행하세요. 즉시 실행하지 마세요.
`.trim();

      process.stdout.write(JSON.stringify({ additionalContext: context }));
      process.exit(0);
    }
  }

  // 매칭 없음 → 빈 출력
  process.exit(0);
}

main();
