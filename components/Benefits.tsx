export default function Benefits() {
  return (
    <section className="benefits" id="benefits">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">⚡ 사전 신청 한정 혜택</span>
          <h2 className="section-title" style={{ color: "white" }}>
            먼저 신청하면
            <br />
            이렇게 <span className="script">받습니다</span> 🎁
          </h2>
          <p className="section-sub">
            4주 파일럿 기간, 신청자 500명까지만 제공합니다.
          </p>
        </div>
        <div className="benefit-grid">
          <div className="benefit-card">
            <span className="benefit-tag">EARLY BIRD</span>
            <div className="big">
              20<small>%</small>
            </div>
            <h4>첫 주문 할인 쿠폰</h4>
            <p>
              사전 신청자 전원에게 즉시 발급. 첫 메뉴를 부담 없이 시도해보세요.
            </p>
          </div>
          <div className="benefit-card">
            <span className="benefit-tag">팀 혜택</span>
            <div className="big">
              FREE<small> 배송</small>
            </div>
            <h4>5인 이상 팀 무료 배송</h4>
            <p>
              같은 회사에서 5명 이상 신청하면 배송비 전액 무료. 팀장님께 공유
              추천!
            </p>
          </div>
          <div className="benefit-card">
            <span className="benefit-tag">우선권</span>
            <div className="big">1st</div>
            <h4>정식 출시 우선 초대</h4>
            <p>
              파일럿 참여자에게 정식 서비스 얼리액세스 + 멤버십 혜택을 먼저
              드립니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
