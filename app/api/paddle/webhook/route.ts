import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";

// Supabase Admin Client (RLS'yi bypass edip profiles ve user_metadata güncellemek için)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

function verifyPaddleSignature(
  rawBody: string,
  signatureHeader: string | null,
  secret: string
): boolean {
  if (!signatureHeader || !secret) return false;

  const parts = Object.fromEntries(
    signatureHeader.split(";").map((part) => {
      const [key, value] = part.split("=");
      return [key.trim(), value?.trim()];
    })
  );

  const ts = parts["ts"];
  const h1 = parts["h1"];
  if (!ts || !h1) return false;

  const signedPayload = `${ts}:${rawBody}`;
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(signedPayload)
    .digest("hex");

  const sigBuf = Buffer.from(h1);
  const expBuf = Buffer.from(expectedSignature);
  if (sigBuf.length !== expBuf.length) return false;

  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("paddle-signature");
    const secret = process.env.PADDLE_WEBHOOK_SECRET || "";

    if (!verifyPaddleSignature(rawBody, signature, secret)) {
      return NextResponse.json(
        { error: "Invalid Paddle signature" },
        { status: 401 }
      );
    }

    const event = JSON.parse(rawBody);
    const eventType: string = event.event_type;
    const data = event.data;

    // Dashboard'dan gönderdiğimiz customData içindeki user_id ve plan
    const userId = data?.custom_data?.user_id;
    const planFromCustomData = data?.custom_data?.plan;

    if (!userId) {
      return NextResponse.json({ received: true, skipped: "No user_id" });
    }

    // Event tipine göre abonelik ve müşteri ID'lerini yakala
    const subscriptionId =
      eventType.startsWith("subscription.")
        ? data?.id ?? null
        : data?.subscription_id ?? null;
    const customerId = data?.customer_id ?? null;

    // Mevcut kullanıcı metadata'sını koruyarak güncellemek için önce çek
    const { data: userRes } = await supabaseAdmin.auth.admin.getUserById(userId);
    const existingMeta = userRes?.user?.user_metadata || {};
    const email = userRes?.user?.email || null;

    if (
      eventType === "transaction.completed" ||
      eventType === "subscription.created" ||
      eventType === "subscription.updated"
    ) {
      const targetPlan = planFromCustomData === "plus" ? "plus" : "pro";

      await supabaseAdmin.from("profiles").upsert({
        id: userId,
        email,
        plan: targetPlan,
        ...(customerId ? { paddle_customer_id: customerId } : {}),
        ...(subscriptionId ? { paddle_subscription_id: subscriptionId } : {}),
        updated_at: new Date().toISOString(),
      });

      await supabaseAdmin.auth.admin.updateUserById(userId, {
        user_metadata: {
          ...existingMeta,
          plan: targetPlan,
        },
      });
    } else if (eventType === "subscription.canceled") {
      await supabaseAdmin.from("profiles").upsert({
        id: userId,
        email,
        plan: "free",
        paddle_subscription_id: null,
        updated_at: new Date().toISOString(),
      });

      await supabaseAdmin.auth.admin.updateUserById(userId, {
        user_metadata: {
          ...existingMeta,
          plan: "free",
        },
      });
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Paddle Webhook Hatası:", err);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}
