export default function Home() {
  const faqs = [
    {
      q: "Which languages and file types are supported?",
      a: "CodeGuard supports all major programming languages including Python, JavaScript, Java, C/C++, Ruby, Go, and more. Upload .py, .js, .java, .cpp, .rb, .go, and other source files."
    },
    {
      q: "How does the plagiarism detection work?",
      a: "We use AST-based similarity analysis combined with token fingerprinting to compare submissions against GitHub public repos, Stack Overflow answers, and your own historical submissions database."
    },
    {
      q: "Is student data kept private and secure?",
      a: "Yes. All submissions are encrypted at rest and in transit. We never share student data with third parties, and you can delete all data at any time from your dashboard."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For CS Professors &amp; Bootcamp Instructors
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Detect Code Plagiarism in<br />
          <span className="text-[#58a6ff]">Student Assignments</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Compare student code submissions against GitHub, Stack Overflow, and previous submissions. Get detailed similarity reports in seconds.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors duration-200"
        >
          Start Detecting Plagiarism
        </a>
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          {[
            ["50+", "Languages"],
            ["99%", "Accuracy"],
            ["&lt;30s", "Per Report"]
          ].map(([stat, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-2xl font-bold text-[#58a6ff]" dangerouslySetInnerHTML={{ __html: stat }} />
              <div className="text-sm text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited submissions",
              "GitHub & Stack Overflow scanning",
              "Historical submission database",
              "Detailed similarity reports",
              "CSV export & API access",
              "Priority email support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started – $15/mo
          </a>
          <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-20 text-center text-xs text-[#8b949e]">
        © {new Date().getFullYear()} CodeGuard. All rights reserved.
      </footer>
    </main>
  );
}
