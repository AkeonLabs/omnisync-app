export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-gray-200 px-6 py-16">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-white">Refund Policy</h1>
        <p className="text-sm text-gray-400">Last updated: December 27, 2026</p>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">1. Subscriptions & Payments</h2>
          <p className="text-gray-300">
            All payments for Akeon are securely processed by our Merchant of Record, Paddle.com.
            Subscriptions automatically renew unless canceled before the end of the current billing period.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">2. Refund Eligibility</h2>
          <p className="text-gray-300">
            We offer a 14-day refund window from the date of your initial purchase. If you are not
            satisfied with Akeon, you may request a full refund within 14 days of your first payment.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">3. How to Request a Refund</h2>
          <p className="text-gray-300">
            To request a refund, please email us at{" "}
            <a href="mailto:akeonsupport@gmail.com" className="text-blue-400 underline">
              akeonsupport@gmail.com
            </a>{" "}
            with your account email and order details, or contact Paddle support directly via your receipt link.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">4. Cancellations</h2>
          <p className="text-gray-300">
            You can cancel your subscription at any time. After cancellation, your access to Pro features
            will continue until the end of your current billing cycle.
          </p>
        </section>
      </div>
    </main>
  );
}
