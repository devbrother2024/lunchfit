import Link from "next/link";

import {
  getSupabaseAdmin,
  type ApplicationRow,
} from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const PRICE_LABEL: Record<string, string> = {
  "9000~10000": "9,000원대",
  "10000~12000": "10,000~12,000원",
  "12000~15000": "12,000~15,000원",
  any: "가격 상관없음",
};

const TEAM_LABEL: Record<string, string> = {
  yes: "팀에서도 써볼래요",
  no: "일단 저만 써볼게요",
};

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type ResultsPageProps = {
  searchParams?: { responseId?: string };
};

async function fetchApplication(id: string): Promise<ApplicationRow | null> {
  if (!UUID_REGEX.test(id)) return null;

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("applications")
    .select(
      "id, location, tastes, price_band, team_order, allergies, email, agreed, coupon_code, created_at"
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("[results:fetchApplication]", error);
    return null;
  }
  return (data as ApplicationRow | null) ?? null;
}

function EmptyState({
  title,
  hint,
}: {
  title: string;
  hint: string;
}) {
  return (
    <main className="apply-shell">
      <div className="apply-card results-card">
        <span className="apply-eyebrow">신청 내역이 없어요</span>
        <h1 className="apply-title">{title}</h1>
        <p className="apply-hint">{hint}</p>
        <div className="step-actions step-actions-center">
          <Link href="/apply" className="btn-primary step-next">
            지금 신청하기
            <span className="arrow">→</span>
          </Link>
        </div>
        <div className="results-footer">
          <Link href="/" className="results-home">
            ← 메인으로 돌아가기
          </Link>
        </div>
      </div>
    </main>
  );
}

export default async function ResultsPage({ searchParams }: ResultsPageProps) {
  const responseId = searchParams?.responseId;

  if (!responseId) {
    return (
      <EmptyState
        title="아직 신청을 완료하지 않으셨네요"
        hint="6개 질문에 답하면 첫 주문 20% 할인 쿠폰을 바로 드려요."
      />
    );
  }

  const application = await fetchApplication(responseId);

  if (!application) {
    return (
      <EmptyState
        title="해당 신청을 찾을 수 없어요"
        hint="링크가 만료되었거나 잘못된 응답 ID일 수 있어요. 다시 신청해 주세요."
      />
    );
  }

  const tastesPreview = application.tastes.slice(0, 3).join(" · ");
  const priceLabel =
    PRICE_LABEL[application.price_band] ?? application.price_band;
  const teamLabel =
    TEAM_LABEL[application.team_order] ?? application.team_order;

  return (
    <main className="apply-shell">
      <div className="apply-card results-card">
        <span className="results-icon">🎉</span>
        <h1 className="apply-title">신청 완료!</h1>
        <p className="apply-hint">
          입력하신 이메일로 쿠폰 코드를 보내드렸어요.
          <br />곧 첫 추천 메뉴와 함께 다시 찾아올게요. 🍱
        </p>

        <div className="coupon-box">
          <span className="coupon-label">첫 주문 20% 할인 쿠폰</span>
          <span className="coupon-code">{application.coupon_code}</span>
        </div>

        <ul className="results-summary">
          <li>
            <span className="results-key">이메일</span>
            <span className="results-value">{application.email}</span>
          </li>
          <li>
            <span className="results-key">회사 위치</span>
            <span className="results-value">{application.location}</span>
          </li>
          {application.tastes.length > 0 && (
            <li>
              <span className="results-key">좋아하는 메뉴</span>
              <span className="results-value">
                {tastesPreview}
                {application.tastes.length > 3 ? " 외" : ""}
              </span>
            </li>
          )}
          <li>
            <span className="results-key">희망 가격대</span>
            <span className="results-value">{priceLabel}</span>
          </li>
          <li>
            <span className="results-key">팀 주문 의향</span>
            <span className="results-value">{teamLabel}</span>
          </li>
          {application.allergies && (
            <li>
              <span className="results-key">알러지·비선호</span>
              <span className="results-value">{application.allergies}</span>
            </li>
          )}
        </ul>

        <div className="step-actions step-actions-center">
          <Link href="/" className="btn-primary step-next">
            메인으로 돌아가기
            <span className="arrow">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
