export default function Nav() {
  return (
    <nav>
      <div className="container">
        <a href="#" style={{ textDecoration: "none" }}>
          <div className="logo">
            <span className="logo-mark">🍱</span>
            런치핏
          </div>
        </a>
        <div className="nav-links">
          <a href="#" className="active">
            홈
          </a>
          <a href="#how">작동방식</a>
          <a href="#benefits">혜택</a>
          <a href="/apply">사전신청</a>
        </div>
        <a href="/apply" className="nav-cta">
          시작하기 →
        </a>
      </div>
    </nav>
  );
}
