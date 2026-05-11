import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="signup">
      <div className="container">
        <div className="cta-card">
          <div className="cta-eyebrow">
            <span className="dot-pulse" />
            500명 한정 · 첫 주문 20% OFF
          </div>
          <h2 className="cta-title">
            <span className="script">1분</span>이면 쿠폰 받아요 🎁
          </h2>
          <p className="cta-sub">
            6개 질문에만 답하면 끝.
            <br />
            취향에 맞춘 첫 주문 20% 할인 쿠폰을 바로 보내드려요.
          </p>
          <Link href="/apply" className="btn-primary cta-btn">
            지금 신청하기
            <span className="arrow">→</span>
          </Link>
          <p className="cta-meta">예상 소요 약 60초 · 언제든 중단 가능</p>
        </div>
      </div>
    </section>
  );
}
