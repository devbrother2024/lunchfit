"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const LOCATIONS = [
  { value: "강남", label: "🏢 강남" },
  { value: "판교", label: "💻 판교" },
  { value: "을지로", label: "🗼 을지로" },
  { value: "기타", label: "📍 그 외" },
] as const;

const TASTES = [
  { value: "든든한 한식", label: "🍚 든든한 한식" },
  { value: "샐러드", label: "🥗 샐러드" },
  { value: "고단백", label: "💪 고단백" },
  { value: "저당/저칼로리", label: "🌱 저당·저칼로리" },
  { value: "도시락", label: "🍱 도시락" },
  { value: "가볍게", label: "🍜 가볍게" },
] as const;

const PRICE_BANDS = [
  { value: "9000~10000", label: "💸 9,000원대" },
  { value: "10000~12000", label: "🍱 10,000~12,000원" },
  { value: "12000~15000", label: "🥂 12,000~15,000원" },
  { value: "any", label: "✨ 가격 상관없음" },
] as const;

const TEAM_OPTIONS = [
  { value: "yes", label: "👥 네, 팀에서도 써볼래요" },
  { value: "no", label: "🙋 일단 저만 써볼게요" },
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOTAL_STEPS = 6;

type Answers = {
  location: string;
  tastes: string[];
  priceBand: string;
  teamOrder: string;
  allergies: string;
  email: string;
  agreed: boolean;
};

const INITIAL_ANSWERS: Answers = {
  location: "",
  tastes: [],
  priceBand: "",
  teamOrder: "",
  allergies: "",
  email: "",
  agreed: false,
};

export default function ApplyPage() {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>(INITIAL_ANSWERS);
  const [stageVisible, setStageVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setStageVisible(false);
    const raf = requestAnimationFrame(() => setStageVisible(true));
    return () => cancelAnimationFrame(raf);
  }, [stepIndex]);

  useEffect(
    () => () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    },
    []
  );

  const goNext = () => {
    setStepIndex((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  };

  const goPrev = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setStepIndex((s) => Math.max(s - 1, 0));
  };

  const queueAutoAdvance = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
    }
    advanceTimerRef.current = window.setTimeout(() => {
      advanceTimerRef.current = null;
      goNext();
    }, 250);
  };

  const selectLocation = (value: string) => {
    setAnswers((a) => ({ ...a, location: value }));
    queueAutoAdvance();
  };

  const toggleTaste = (value: string) => {
    setAnswers((a) => ({
      ...a,
      tastes: a.tastes.includes(value)
        ? a.tastes.filter((v) => v !== value)
        : [...a.tastes, value],
    }));
  };

  const selectPrice = (value: string) => {
    setAnswers((a) => ({ ...a, priceBand: value }));
    queueAutoAdvance();
  };

  const selectTeam = (value: string) => {
    setAnswers((a) => ({ ...a, teamOrder: value }));
    queueAutoAdvance();
  };

  const isStepValid = useMemo(() => {
    switch (stepIndex) {
      case 0:
        return answers.location !== "";
      case 1:
        return answers.tastes.length > 0;
      case 2:
        return answers.priceBand !== "";
      case 3:
        return answers.teamOrder !== "";
      case 4:
        return true;
      case 5:
        return EMAIL_REGEX.test(answers.email) && answers.agreed;
      default:
        return false;
    }
  }, [stepIndex, answers]);

  const handleSubmit = async () => {
    if (!isStepValid || submitting) return;
    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location: answers.location,
          tastes: answers.tastes,
          priceBand: answers.priceBand,
          teamOrder: answers.teamOrder,
          allergies: answers.allergies,
          email: answers.email,
          agreed: answers.agreed,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { id?: string; couponCode?: string; error?: string }
        | null;

      if (!response.ok || !data?.id) {
        const message =
          data?.error ?? "신청을 저장하지 못했습니다. 잠시 후 다시 시도해주세요.";
        setSubmitError(message);
        setSubmitting(false);
        return;
      }

      router.push(`/results?responseId=${encodeURIComponent(data.id)}`);
    } catch (error) {
      console.error("[apply:submit] 네트워크 오류:", error);
      setSubmitError("네트워크 오류가 발생했어요. 잠시 후 다시 시도해주세요.");
      setSubmitting(false);
    }
  };

  const isLastStep = stepIndex === TOTAL_STEPS - 1;
  const isAllergyStep = stepIndex === 4;
  const progressPercent = ((stepIndex + 1) / TOTAL_STEPS) * 100;

  return (
    <main className="apply-shell">
      <header className="apply-topbar">
        <Link href="/" className="apply-logo">
          <span className="logo-mark">🍱</span>
          런치핏
        </Link>
        <Link href="/" className="apply-exit">
          나가기
        </Link>
      </header>

      <div className="apply-card">
        <div className="apply-progress">
          <span className="apply-progress-label">
            <strong>{stepIndex + 1}</strong> / {TOTAL_STEPS}
          </span>
          <div className="apply-progress-track">
            <div
              className="apply-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div
          key={stepIndex}
          className={`apply-stage ${stageVisible ? "is-visible" : ""}`}
        >
          {stepIndex === 0 && (
            <Step
              eyebrow="STEP 01"
              title="회사가 어디에 있나요?"
              hint="가까운 권역을 알려주시면 그 동네 메뉴를 우선 추천해 드려요."
            >
              <div className="option-grid option-grid-2">
                {LOCATIONS.map((opt) => (
                  <button
                    type="button"
                    key={opt.value}
                    className={`option-card ${
                      answers.location === opt.value ? "is-selected" : ""
                    }`}
                    onClick={() => selectLocation(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </Step>
          )}

          {stepIndex === 1 && (
            <Step
              eyebrow="STEP 02"
              title="어떤 메뉴 스타일을 좋아하세요?"
              hint="좋아하는 걸 모두 골라 주세요. (복수 선택)"
            >
              <div className="option-grid option-grid-2">
                {TASTES.map((opt) => (
                  <button
                    type="button"
                    key={opt.value}
                    className={`option-card ${
                      answers.tastes.includes(opt.value) ? "is-selected" : ""
                    }`}
                    onClick={() => toggleTaste(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </Step>
          )}

          {stepIndex === 2 && (
            <Step
              eyebrow="STEP 03"
              title="한 끼 희망 가격대는?"
              hint="평소 점심에 쓰는 예산을 알려주세요."
            >
              <div className="option-grid option-grid-1">
                {PRICE_BANDS.map((opt) => (
                  <button
                    type="button"
                    key={opt.value}
                    className={`option-card option-card-row ${
                      answers.priceBand === opt.value ? "is-selected" : ""
                    }`}
                    onClick={() => selectPrice(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </Step>
          )}

          {stepIndex === 3 && (
            <Step
              eyebrow="STEP 04"
              title="팀 주문에도 관심 있나요?"
              hint="여러 명이 함께 쓰는 팀 플랜도 준비 중이에요."
            >
              <div className="option-grid option-grid-1">
                {TEAM_OPTIONS.map((opt) => (
                  <button
                    type="button"
                    key={opt.value}
                    className={`option-card option-card-row ${
                      answers.teamOrder === opt.value ? "is-selected" : ""
                    }`}
                    onClick={() => selectTeam(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </Step>
          )}

          {stepIndex === 4 && (
            <Step
              eyebrow="STEP 05"
              title="못 먹거나 피하는 음식이 있나요?"
              hint="없으면 비워두고 건너뛰셔도 돼요."
            >
              <textarea
                className="apply-textarea"
                placeholder="예) 새우, 땅콩, 매운 음식 못 먹어요"
                value={answers.allergies}
                onChange={(e) =>
                  setAnswers((a) => ({ ...a, allergies: e.target.value }))
                }
                rows={4}
              />
            </Step>
          )}

          {stepIndex === 5 && (
            <Step
              eyebrow="STEP 06"
              title="쿠폰 받을 이메일을 알려주세요"
              hint="발급된 20% 할인 쿠폰을 이 주소로 보내드려요."
            >
              <input
                className="apply-input"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="lunch@company.com"
                value={answers.email}
                onChange={(e) =>
                  setAnswers((a) => ({ ...a, email: e.target.value }))
                }
              />
              <label className="apply-consent">
                <input
                  type="checkbox"
                  checked={answers.agreed}
                  onChange={(e) =>
                    setAnswers((a) => ({ ...a, agreed: e.target.checked }))
                  }
                />
                <span>
                  (필수) 파일럿 운영을 위해 이메일/취향 정보 수집·이용에
                  동의합니다. 캠페인 종료 후 파기됩니다.
                </span>
              </label>
            </Step>
          )}
        </div>

        <div className="step-actions">
          <button
            type="button"
            className="btn-ghost"
            onClick={goPrev}
            disabled={stepIndex === 0}
          >
            ← 이전
          </button>
          {isLastStep ? (
            <button
              type="button"
              className="btn-primary step-next"
              onClick={handleSubmit}
              disabled={!isStepValid || submitting}
            >
              {submitting ? "전송 중..." : "신청 완료"}
              <span className="arrow">→</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn-primary step-next"
              onClick={goNext}
              disabled={!isStepValid}
            >
              {isAllergyStep && answers.allergies.trim() === ""
                ? "건너뛰기"
                : "다음"}
              <span className="arrow">→</span>
            </button>
          )}
        </div>

        {submitError && (
          <p className="apply-submit-error" role="alert">
            {submitError}
          </p>
        )}
      </div>
    </main>
  );
}

function Step({
  eyebrow,
  title,
  hint,
  children,
}: {
  eyebrow: string;
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="apply-question">
      <span className="apply-eyebrow">{eyebrow}</span>
      <h1 className="apply-title">{title}</h1>
      {hint && <p className="apply-hint">{hint}</p>}
      <div className="apply-question-body">{children}</div>
    </div>
  );
}
