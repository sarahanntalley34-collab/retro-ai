import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({ component: PrivacyPage });

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-xl sticky top-0 z-50">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-xl font-bold text-indigo-400">RetroAI</Link>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: July 2026</p>

        <section className="space-y-6 text-gray-300 leading-relaxed">
          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">1. Information We Collect</h2>
            <p>When you use RetroAI, we collect:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li><strong>Account information:</strong> Your name, email address, and password (securely hashed)</li>
              <li><strong>GitHub data:</strong> With your permission, we access pull requests, commits, reviews, and repository metadata from your connected GitHub account</li>
              <li><strong>Payment information:</strong> If you subscribe to a paid plan, payment is processed by Stripe — we do not store credit card numbers</li>
              <li><strong>Usage data:</strong> Retro reports generated, sprint analyses run, and feature interactions</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">2. How We Use Your Data</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>To analyze your team's sprint metrics and generate retrospective reports</li>
              <li>To improve our AI models and product features</li>
              <li>To communicate with you about your account and product updates</li>
              <li>To process payments and manage subscriptions</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">3. Data Sharing</h2>
            <p>We do not sell your personal data. We share data only with:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li><strong>GitHub:</strong> For OAuth authentication and repository data access</li>
              <li><strong>Stripe:</strong> For payment processing and subscription management</li>
              <li><strong>OpenAI:</strong> For generating AI-powered retro report content (anonymized metrics only)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">4. Data Retention</h2>
            <p>We retain your data for as long as your account is active. If you delete your account, we delete your data within 30 days.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">5. Your Rights</h2>
            <p>You have the right to access, correct, or delete your data at any time. Contact us at the email below.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-100 mb-3">6. Contact</h2>
            <p>For privacy-related inquiries, contact us at privacy@retroai.app.</p>
          </div>
        </section>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <Link to="/" className="text-indigo-400 hover:text-indigo-300">&larr; Back to home</Link>
        </div>
      </main>
    </div>
  );
}