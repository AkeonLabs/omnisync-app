import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    const token = authHeader?.replace("Bearer ", "");
    if (!token) {
      return NextResponse.json({ error: "Yetkisiz istek" }, { status: 401 });
    }

    const { data: { user }, error: userError } = await supabaseAdmin.auth.getUser(token);
    if (userError || !user) {
      return NextResponse.json({ error: "Geçersiz oturum" }, { status: 401 });
    }

    const { reason, note } = await req.json();

    // 1. Kullanıcının profiles tablosundaki paddle_subscription_id değerini al
    const { data: profile } = await supabaseAdmin
      .from("profiles")
      .select("paddle_subscription_id")
      .eq("id", user.id)
      .single();

    const subId = profile?.paddle_subscription_id;
    const isSandbox = process.env.NEXT_PUBLIC_PADDLE_ENV === "sandbox";
    const paddleBaseUrl = isSandbox
      ? "https://sandbox-api.paddle.com"
      : "https://api.paddle.com";

    // 2. Eğer aktif bir Paddle aboneliği varsa Paddle API'den iptal et
    if (subId && process.env.PADDLE_API_KEY) {
      const cancelRes = await fetch(`${paddleBaseUrl}/subscriptions/${subId}/cancel`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.PADDLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ effective_from: "immediately" }),
      });

      if (!cancelRes.ok) {
        const errData = await cancelRes.json().catch(() => ({}));
        console.error("Paddle iptal hatası:", errData);
        return NextResponse.json(
          { error: "Paddle aboneliği iptal edilemedi", details: errData },
          { status: 500 }
        );
      }
    }

    // 3. profiles tablosunu güncelle
    await supabaseAdmin.from("profiles").upsert({
      id: user.id,
      email: user.email,
      plan: "free",
      paddle_subscription_id: null,
      updated_at: new Date().toISOString(),
    });

    // 4. Supabase Auth metadata'sını da senkronize et
    await supabaseAdmin.auth.admin.updateUserById(user.id, {
      user_metadata: {
        ...user.user_metadata,
        plan: "free",
        last_downgrade_reason: reason || "",
        last_downgrade_note: note || "",
        last_downgrade_at: new Date().toISOString(),
      },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Cancel API hatası:", err);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
