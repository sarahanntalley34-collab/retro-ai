import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({ component: TermsPage });

function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-xl sticky top-0 z-50">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-xl font-bold text-indigo-400">RetroAI</Link>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: July 2026</p>

        <section className="space-y-6 text-gray-300 leading-relaxed">
          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">1. Acceptance of Terms</h2>
            <p>By using RetroAI ("the Service"), you agree to these Terms of Service. If you do not agree, do not use the Service.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">2. Description of Service</h2>
            <p>RetroAI is a SaaS tool that analyzes GitHub repository data to generate automated sprint retrospective reports with data-driven insights and action items.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">3. User Accounts</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>You are responsible for maintaining the confidentiality of your account credentials</li>
              <li>You must provide accurate and complete information when creating an account</li>
              <li>You are responsible for all activity under your account</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">4. Subscriptions and Billing</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Free plan:</strong> 1 retro report per month, public repos only, up to 10 team members</li>
              <li><strong>Pro plan ($49/month):</strong> Unlimited retros, private repos, Slack integration, multiple teams</li>
              <li><strong>Enterprise plan ($149/month):</strong> Everything in Pro plus custom templates, SSO, priority support</li>
              <li>Subscriptions auto-renew monthly. You can cancel at any time via the billing portal</li>
              <li>Refunds are handled on a case-by-case basis</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">5. Acceptable Use</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>You may not use the Service for any illegal purpose</li>
              <li>You may not attempt to reverse-engineer or abuse the Service</li>
              <li>You may not use the Service to harass, abuse, or harm others</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">6. Data and Privacy</h2>
            <p>Your use of the Service is governed by our Privacy Policy. We use GitHub data only to generate retro reports and do not share your data with third parties except as described in our Privacy Policy.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">7. Limitation of Liability</h2>
            <p>RetroAI is provided "as is" without warranty of any kind. We are not liable for any damages arising from your use of the Service.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">8. Changes to Terms</h2>
            <p>We may update these terms at any time. Continued use of the Service after changes constitutes acceptance of the new terms.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">9. Contact</h2>
            <p>For questions about these terms, contact us at legal@retroai.app.</p>
          </div>
        </section>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <Link to="/" className="text-indigo-400 hover:text-indigo-300">&larr; Back to home</Link>
        </div>
      </main>
    </div>
  );
}