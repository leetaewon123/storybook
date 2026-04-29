import "./Button.css";

export default function Button({
  children,
  disabled = false,
  onClick,
  size = "medium",
  type = "primary", // 타입을 동적으로 받아옵니다. 기본값은 'primary'
}) {
  // size와 type을 기반으로 적절한 클래스 이름을 동적으로 생성합니다.
  const sizeClass = size ? size : "medium"; // size가 없다면 기본값 'medium'을 사용
  const typeClass = type ? `btn-${type}` : "btn-primary"; // type이 없으면 기본값 'btn-primary' 사용

  return (
    <button
      className={`btn ${typeClass} ${sizeClass}`} // btn, type, size를 동적으로 클래스에 추가
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
