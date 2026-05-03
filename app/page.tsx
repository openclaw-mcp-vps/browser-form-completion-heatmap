export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase">
          Form Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          See Exactly Where Users<br />
          <span className="text-[#58a6ff]">Abandon Your Forms</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Drop a single JS snippet on your site. Instantly get heatmaps of cursor movement, field completion times, and drop-off points — so you can fix leaks and boost conversions.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start Free Trial — $39/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No credit card required for 14-day trial. Cancel anytime.</p>

        {/* Mock heatmap visual */}
        <div className="mt-14 rounded-xl border border-[#30363d] bg-[#161b22] p-6 text-left">
          <p className="text-xs text-[#6e7681] mb-3 uppercase tracking-widest">Live Form Heatmap Preview</p>
          <div className="space-y-3">
            {[
              { label: "Full Name", pct: 95, color: "bg-green-500" },
              { label: "Email Address", pct: 88, color: "bg-green-400" },
              { label: "Phone Number", pct: 54, color: "bg-yellow-400" },
              { label: "Shipping Address", pct: 31, color: "bg-orange-400" },
              { label: "Payment Details", pct: 12, color: "bg-red-500" },
            ].map((field) => (
              <div key={field.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#c9d1d9]">{field.label}</span>
                  <span className="text-[#8b949e]">{field.pct}% completed</span>
                </div>
                <div className="h-2 rounded-full bg-[#21262d]">
                  <div
                    className={`h-2 rounded-full ${field.color}`}
                    style={{ width: `${field.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#58a6ff] bg-[#161b22] p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$39</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · unlimited forms</p>
          <ul className="text-left space-y-2 mb-8 text-sm text-[#c9d1d9]">
            {[
              "JS snippet — 1 line install",
              "Real-time field heatmaps",
              "Cursor movement replay",
              "Drop-off funnel analytics",
              "Unlimited tracked forms",
              "Email alerts on high drop-off",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "How do I install the tracker?",
              a: "After subscribing, you get a one-line JavaScript snippet. Paste it into your site's <head> and tracking starts immediately — no build step required."
            },
            {
              q: "Does it slow down my website?",
              a: "No. The script is loaded asynchronously and deferred, so it never blocks page rendering. It's under 4 KB gzipped."
            },
            {
              q: "What data is collected?",
              a: "We capture field focus/blur events, time-on-field, cursor coordinates within the form, and submission or abandonment events. No passwords or sensitive values are ever recorded."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-lg p-5 bg-[#161b22]">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
