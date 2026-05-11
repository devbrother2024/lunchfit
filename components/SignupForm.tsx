"use client";

import { FormEvent, useState } from "react";

const TASTES = [
  { value: "든든한 한식", label: "🍚 든든한 한식" },
  { value: "샐러드", label: "🥗 샐러드" },
  { value: "고단백", label: "💪 고단백" },
  { value: "저당/저칼로리", label: "🌱 저당·저칼로리" },
  { value: "도시락", label: "🍱 도시락" },
  { value: "가볍게", label: "🍜 가볍게" },
];

const LOCATIONS = [
  { value: "강남", label: "🏢 강남" },
  { value: "판교", label: "💻 판교" },
  { value: "을지로", label: "🗼 을지로" },
  { value: "기타", label: "📍 그 외" },
];

const TEAM_OPTIONS = [
  { value: "yes", label: "👥 네, 팀에서도 써볼래요" },
  { value: "no", label: "🙋 일단 저만 써볼게요" },
];

export default function SignupForm() {
  const [submitted, setSubmitted] = useState(false);
  const [couponCode, setCouponCode] = useState("LUNCHFIT20");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [tastes, setTastes] = useState<string[]>([]);
  const [price, setPrice] = useState("");
  const [team, setTeam] = useState("");
  const [allergy, setAllergy] = useState("");
  const [agree, setAgree] = useState(false);

  const toggleTaste = (value: string) => {
    setTastes((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("올바른 이메일 주소를 입력해주세요. ✉️");
      return;
    }
    if (!location) {
      alert("회사 위치를 선택해주세요. 📍");
      return;
    }
    if (!agree) {
      alert("개인정보 수집·이용에 동의해주세요.");
      return;
    }

    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    setCouponCode(`LUNCH-${random}`);
    setSubmitted(true);

    if (typeof window !== "undefined") {
      document
        .getElementById("signup")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="signup" id="signup">
      <div className="container">
        <div className="form-wrap">
          {!submitted ? (
            <div id="formView">
              <div className="form-head">
                <h2>
                  <span className="script">20%</span> 할인 쿠폰 받기 🎁
                </h2>
                <p>30초면 끝나요. 신청 즉시 쿠폰 코드를 발급해 드립니다.</p>
              </div>

              <form id="signupForm" noValidate onSubmit={handleSubmit}>
                <div className="field">
                  <label>
                    이메일 <span className="req">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="lunch@company.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label>
                    회사 위치 <span className="req">*</span>
                  </label>
                  <div className="radio-group" data-name="location">
                    {LOCATIONS.map((opt) => (
                      <label
                        key={opt.value}
                        className={`radio-card ${
                          location === opt.value ? "active" : ""
                        }`}
                      >
                        <input
                          type="radio"
                          name="location"
                          value={opt.value}
                          checked={location === opt.value}
                          onChange={() => setLocation(opt.value)}
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="field">
                  <label>좋아하는 메뉴 스타일 (복수 선택)</label>
                  <div className="chips" data-name="taste">
                    {TASTES.map((opt) => (
                      <label
                        key={opt.value}
                        className={`chip ${
                          tastes.includes(opt.value) ? "active" : ""
                        }`}
                      >
                        <input
                          type="checkbox"
                          value={opt.value}
                          checked={tastes.includes(opt.value)}
                          onChange={() => toggleTaste(opt.value)}
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="field">
                  <label>희망 가격대 (1회 기준)</label>
                  <select
                    name="price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  >
                    <option value="">선택해주세요</option>
                    <option value="9000~10000">9,000원대</option>
                    <option value="10000~12000">10,000~12,000원</option>
                    <option value="12000~15000">12,000~15,000원</option>
                    <option value="가격 상관없음">가격 상관없음</option>
                  </select>
                </div>

                <div className="field">
                  <label>팀 단위 주문도 관심 있으세요?</label>
                  <div className="radio-group" data-name="team">
                    {TEAM_OPTIONS.map((opt) => (
                      <label
                        key={opt.value}
                        className={`radio-card ${
                          team === opt.value ? "active" : ""
                        }`}
                      >
                        <input
                          type="radio"
                          name="team"
                          value={opt.value}
                          checked={team === opt.value}
                          onChange={() => setTeam(opt.value)}
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="field">
                  <label>알레르기 / 못 먹는 음식 (선택)</label>
                  <textarea
                    name="allergy"
                    placeholder="예) 새우, 땅콩, 매운 음식 못 먹어요"
                    value={allergy}
                    onChange={(e) => setAllergy(e.target.value)}
                  />
                </div>

                <label className="consent">
                  <input
                    type="checkbox"
                    id="agree"
                    required
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                  />
                  <span>
                    (필수) 파일럿 운영을 위해 이메일/취향 정보 수집·이용에
                    동의합니다. 캠페인 종료 후 파기됩니다.
                  </span>
                </label>

                <button type="submit" className="submit-btn">
                  🎁 20% 할인 쿠폰 받기 →
                </button>
              </form>
            </div>
          ) : (
            <div id="successView" className="success show">
              <span className="icon">🎉</span>
              <h3>신청 완료!</h3>
              <p>입력하신 이메일로 쿠폰 코드를 보내드렸어요.</p>
              <p>곧 첫 추천 메뉴와 함께 다시 찾아올게요. 🍱</p>
              <div className="coupon-code" id="couponCode">
                {couponCode}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
