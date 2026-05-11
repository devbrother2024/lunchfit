export default function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="container">
        <div className="how-head">
          <span className="eyebrow">작동 방식</span>
          <h2 className="section-title">
            우리의{" "}
            <span className="script">
              3단계
              <svg>
                <use href="#underline" />
              </svg>
            </span>
            <br />
            루틴 🚀
          </h2>
        </div>
        <div className="steps">
          <div className="step">
            <div className="step-icon-wrap">✍️</div>
            <svg className="step-deco" viewBox="0 0 70 70">
              <g fill="#6B4EE6" opacity=".4">
                <circle cx="6" cy="6" r="2" />
                <circle cx="20" cy="6" r="2" />
                <circle cx="34" cy="6" r="2" />
                <circle cx="6" cy="20" r="2" />
                <circle cx="20" cy="20" r="2" />
                <circle cx="34" cy="20" r="2" />
              </g>
            </svg>
            <div>
              <h4>
                취향 입력
                <span className="sub-script">단 30초면 OK</span>
              </h4>
              <p>좋아하는 메뉴 스타일, 알레르기, 가격대만 알려주세요.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-icon-wrap">📬</div>
            <svg className="step-deco" viewBox="0 0 70 70">
              <path
                d="M5 35 Q 25 10, 45 35 T 65 35"
                stroke="#FFD23F"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <div>
              <h4>
                주간 메뉴 도착
                <span className="sub-script">매주 월요일 9시</span>
              </h4>
              <p>추천 메뉴 3~5개가 도착해요. 원하는 날짜만 선택.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-icon-wrap">🍱</div>
            <svg className="step-deco" viewBox="0 0 70 70">
              <circle
                cx="35"
                cy="35"
                r="28"
                fill="none"
                stroke="#6B4EE6"
                strokeWidth="2.5"
                strokeDasharray="3 5"
              />
            </svg>
            <div>
              <h4>
                사무실로 배송
                <span className="sub-script">점심시간에 딱 맞춰</span>
              </h4>
              <p>자리에서 받고, 바로 식사. 줄 서지 않아도 됩니다.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
