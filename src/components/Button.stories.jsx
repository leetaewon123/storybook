import Button from "./Button";

// 버튼 크기와 스타일을 정의할 수 있는 기본 설정
const ButtonStories = {
  title: "Components/Button",
  component: Button,
  args: {
    // ✅ 여기에 기본값 정의
    size: "medium",
    type: "primary",
  },
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["xlarge", "large", "medium", "small"], // ← 여기로 이동
    },
  },
  parameters: {
    // ✅ 코드 블록을 Docs 탭에서 보여줌
    docs: {
      source: {
        type: "code", // 실제 소스코드 표시
      },
    },
  },
};

export default ButtonStories;

export const Primary = {
  args: {
    children: "신규등록",
    size: "xlarge",
    type: "primary",
  },
  parameters: {
    docs: {
      // ✅ 각 Story마다 보여줄 커스텀 코드 직접 지정 가능
      source: {
        code: `<Button size="xlarge" type="primary">신규등록</Button>`,
      },
    },
  },
};

export const Secondary = {
  args: {
    children: "변경하기",
    size: "large",
    type: "secondary",
  },
};

export const Text = {
  args: {
    children: "자세히보기 >",
    size: "large",
    type: "text",
  },
};

export const Delete = {
  args: {
    children: "삭제하기",
    disabled: true,
    size: "xlarge",
    type: "danger",
  },
};
