import { NextResponse } from "next/server";

import { getSupabaseAdmin } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_LOCATIONS = new Set(["강남", "판교", "을지로", "기타"]);
const ALLOWED_PRICE_BANDS = new Set([
  "9000~10000",
  "10000~12000",
  "12000~15000",
  "any",
]);
const ALLOWED_TEAM_ORDER = new Set(["yes", "no"]);
const ALLOWED_TASTES = new Set([
  "든든한 한식",
  "샐러드",
  "고단백",
  "저당/저칼로리",
  "도시락",
  "가볍게",
]);

type SubmitBody = {
  location?: unknown;
  tastes?: unknown;
  priceBand?: unknown;
  teamOrder?: unknown;
  allergies?: unknown;
  email?: unknown;
  agreed?: unknown;
};

function generateCouponCode() {
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `LUNCH-${random}`;
}

export async function POST(request: Request) {
  let body: SubmitBody;
  try {
    body = (await request.json()) as SubmitBody;
  } catch {
    return NextResponse.json({ error: "잘못된 요청 본문입니다." }, { status: 400 });
  }

  const location = typeof body.location === "string" ? body.location : "";
  const tastes = Array.isArray(body.tastes)
    ? body.tastes.filter((t): t is string => typeof t === "string")
    : [];
  const priceBand = typeof body.priceBand === "string" ? body.priceBand : "";
  const teamOrder = typeof body.teamOrder === "string" ? body.teamOrder : "";
  const allergiesRaw =
    typeof body.allergies === "string" ? body.allergies.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const agreed = body.agreed === true;

  if (!ALLOWED_LOCATIONS.has(location)) {
    return NextResponse.json({ error: "유효하지 않은 지역입니다." }, { status: 400 });
  }
  if (tastes.length === 0 || tastes.some((t) => !ALLOWED_TASTES.has(t))) {
    return NextResponse.json({ error: "취향을 1개 이상 선택해주세요." }, { status: 400 });
  }
  if (!ALLOWED_PRICE_BANDS.has(priceBand)) {
    return NextResponse.json({ error: "유효하지 않은 가격대입니다." }, { status: 400 });
  }
  if (!ALLOWED_TEAM_ORDER.has(teamOrder)) {
    return NextResponse.json({ error: "팀 주문 여부를 선택해주세요." }, { status: 400 });
  }
  if (allergiesRaw.length > 250) {
    return NextResponse.json({ error: "알러지/비선호 음식은 250자 이내로 작성해주세요." }, { status: 400 });
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "이메일 형식이 올바르지 않습니다." }, { status: 400 });
  }
  if (!agreed) {
    return NextResponse.json({ error: "개인정보 수집 동의가 필요합니다." }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();

  let lastError: { message: string } | null = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const couponCode = generateCouponCode();
    const { data, error } = await supabase
      .from("applications")
      .insert({
        location,
        tastes,
        price_band: priceBand,
        team_order: teamOrder,
        allergies: allergiesRaw.length > 0 ? allergiesRaw : null,
        email,
        agreed,
        coupon_code: couponCode,
      })
      .select("id, coupon_code")
      .single();

    if (!error && data) {
      return NextResponse.json({
        id: data.id,
        couponCode: data.coupon_code,
      });
    }

    lastError = error ?? { message: "알 수 없는 오류" };
    if (error?.code !== "23505") break; // unique violation 이외에는 재시도하지 않음
  }

  console.error("[applications:POST] insert 실패:", lastError);
  return NextResponse.json(
    { error: "신청을 저장하지 못했습니다. 잠시 후 다시 시도해주세요." },
    { status: 500 }
  );
}
