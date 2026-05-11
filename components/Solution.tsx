export default function Solution() {
  return (
    <section className="solution">
      <div className="container">
        <div className="solution-wrap">
          <div>
            <span className="eyebrow">런치핏이 해결합니다</span>
            <h2 className="section-title">
              취향 입력 한 번이면
              <br />
              다음 주 점심이{" "}
              <span className="script yellow">
                정리
                <svg>
                  <use href="#underline" />
                </svg>
              </span>{" "}
              돼요 ✨
            </h2>
            <p className="section-sub">
              매주 월요일, 당신을 위한 3~5개 메뉴 조합이 도착합니다. 마음에 드는
              날짜만 톡 누르면 끝.
            </p>
            <ul className="solution-list">
              <li>
                <span className="check">✓</span>
                <div>
                  <strong>10초 안에 결정 끝</strong>
                  <span>추천 중에서 고르기만. 검색 0번.</span>
                </div>
              </li>
              <li>
                <span className="check">✓</span>
                <div>
                  <strong>내 취향, 내 알레르기 반영</strong>
                  <span>한식·샐러드·고단백·저당 — 원하는 기준만 켜두세요.</span>
                </div>
              </li>
              <li>
                <span className="check">✓</span>
                <div>
                  <strong>사무실로 정시 배송</strong>
                  <span>점심시간에 맞춰 도착. 줄 서지 않아도 됩니다.</span>
                </div>
              </li>
              <li>
                <span className="check">✓</span>
                <div>
                  <strong>팀 주문도 링크 하나로</strong>
                  <span>팀장이 공유 → 각자 선택 → 한 번에 정리.</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="phone-stage">
            <div className="phone-mock">
              <div className="phone-header">
                <div className="phone-title">이번 주 추천 메뉴</div>
                <div className="phone-day">5월 12일 월</div>
              </div>
              <div className="menu-card selected">
                <span className="menu-emoji">🥗</span>
                <div className="menu-info">
                  <div className="menu-name">닭가슴살 콥 샐러드</div>
                  <div className="menu-tag">#고단백 #저당</div>
                </div>
                <span className="menu-pick">선택</span>
              </div>
              <div className="menu-card">
                <span className="menu-emoji">🍱</span>
                <div className="menu-info">
                  <div className="menu-name">제육 도시락</div>
                  <div className="menu-tag">#든든한한식</div>
                </div>
              </div>
              <div className="menu-card">
                <span className="menu-emoji">🍜</span>
                <div className="menu-info">
                  <div className="menu-name">담백 우동 정식</div>
                  <div className="menu-tag">#가볍게</div>
                </div>
              </div>
              <div className="menu-card">
                <span className="menu-emoji">🌯</span>
                <div className="menu-info">
                  <div className="menu-name">통밀 치킨 랩</div>
                  <div className="menu-tag">#한손식사</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
