import { NextResponse } from "next/server";

import { getSupabaseAdmin } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(
  _request: Request,
  context: { params: { id: string } }
) {
  const { id } = context.params;

  if (!UUID_REGEX.test(id)) {
    return NextResponse.json(
      { error: "유효하지 않은 응답 ID입니다." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("applications")
    .select(
      "id, location, tastes, price_band, team_order, allergies, email, agreed, coupon_code, created_at"
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("[applications/:id:GET] select 실패:", error);
    return NextResponse.json(
      { error: "응답을 불러오지 못했습니다." },
      { status: 500 }
    );
  }

  if (!data) {
    return NextResponse.json({ error: "응답을 찾을 수 없습니다." }, { status: 404 });
  }

  return NextResponse.json({ application: data });
}
