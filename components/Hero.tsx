export default function Hero() {
  return (
    <header className="hero">
      <svg className="deco deco-1" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="#6B4EE6"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <circle
          cx="50"
          cy="50"
          r="30"
          fill="none"
          stroke="#6B4EE6"
          strokeWidth="2"
        />
      </svg>
      <svg className="deco deco-2" viewBox="0 0 130 80">
        <path
          d="M5 40 Q 30 5, 65 40 T 125 40"
          stroke="#FFD23F"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <svg className="deco deco-3" viewBox="0 0 80 80">
        <path
          d="M10 40 Q 40 10, 70 40 T 70 70"
          stroke="#6B4EE6"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <polygon points="68,68 78,72 72,80" fill="#6B4EE6" />
      </svg>
      <svg className="deco deco-4" viewBox="0 0 70 70" style={{ opacity: 0.5 }}>
        <g fill="#6B4EE6">
          <circle cx="10" cy="10" r="2" />
          <circle cx="25" cy="10" r="2" />
          <circle cx="40" cy="10" r="2" />
          <circle cx="55" cy="10" r="2" />
          <circle cx="10" cy="25" r="2" />
          <circle cx="25" cy="25" r="2" />
          <circle cx="40" cy="25" r="2" />
          <circle cx="55" cy="25" r="2" />
          <circle cx="10" cy="40" r="2" />
          <circle cx="25" cy="40" r="2" />
          <circle cx="40" cy="40" r="2" />
          <circle cx="55" cy="40" r="2" />
        </g>
      </svg>

      <svg className="stamp" viewBox="0 0 100 100">
        <defs>
          <path
            id="stamp-circle"
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <circle cx="50" cy="50" r="46" fill="#FFD23F" />
        <circle cx="50" cy="50" r="32" fill="#F4F1FF" />
        <text
          fontFamily="Pretendard, sans-serif"
          fontSize="9.5"
          fontWeight="800"
          fill="#1A1635"
        >
          <textPath href="#stamp-circle" startOffset="0">
            ★ 4주 파일럿 운영중 · 500명 한정 ·{" "}
          </textPath>
        </text>
        <text
          x="50"
          y="48"
          textAnchor="middle"
          fontSize="14"
          fontWeight="900"
          fill="#6B4EE6"
        >
          런치
        </text>
        <text
          x="50"
          y="62"
          textAnchor="middle"
          fontSize="14"
          fontWeight="900"
          fill="#6B4EE6"
        >
          핏
        </text>
      </svg>

      <div className="tag-bubbles">
        <div className="tag-bubble">#취향저격</div>
        <div className="tag-bubble">#점심해방</div>
        <div className="tag-bubble">#사무실배송</div>
      </div>

      <div className="container">
        <div className="badge">
          <span className="dot-pulse"></span>
          사전 신청자 한정 · 첫 주문 20% OFF
        </div>
        <h1>
          <span className="strike-wrap">
            오늘 점심 뭐 먹지?
            <svg>
              <use href="#strike" />
            </svg>
          </span>
          <br />
          이제는{" "}
          <span className="script">
            취향대로
            <svg>
              <use href="#underline-purple" />
            </svg>
          </span>
          ,<br />
          <span className="script yellow">
            알아서
            <svg>
              <use href="#underline" />
            </svg>
          </span>{" "}
          도착합니다.
        </h1>
        <p className="sub">
          매일 반복되는 점심 고민, 30초 취향 입력으로 끝.
          <br />
          매주 추천받고, 마음에 드는 날만 선택하세요.
        </p>
        <div className="cta-group">
          <a href="/apply" className="btn-primary">
            20% 할인 쿠폰 받기
            <span className="arrow">→</span>
          </a>
          <a href="#how" className="btn-secondary">
            어떻게 작동하나요?
          </a>
        </div>
        <div className="hero-meta">
          <span>30초 신청</span>
          <span>4주 파일럿 한정</span>
          <span>강남·판교·을지로</span>
        </div>
      </div>
    </header>
  );
}
