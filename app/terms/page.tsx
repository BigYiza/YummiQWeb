import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service - YummiQ',
  description: 'YummiQ terms of service, explaining your rights and obligations when using our products and services',
}

export default function TermsPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
          
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-8">
            <p className="text-blue-700">
              <strong>Last updated:</strong> January 1, 2024
            </p>
          </div>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-600 mb-4">
              Welcome to YummiQ's products and services. These Terms of Service (hereinafter referred to as the "Agreement") constitute a legally binding agreement between you and YummiQ
              regarding your use of our products and services. By accessing or using our services, you agree to be bound by these terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Description of Services</h2>
            <p className="text-gray-600 mb-4">
              YummiQ provides smart product solutions, including but not limited to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li>Smart device integration and control services</li>
              <li>AI-powered recognition and automation services</li>
              <li>Global platform connectivity services</li>
              <li>Data analytics and insights services</li>
              <li>Mobile applications and web services</li>
              <li>Technical support and customer service</li>
              <li>Related documentation and training materials</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. User Accounts</h2>
            <p className="text-gray-600 mb-4">
              To access certain features of our services, you may need to create an account. You are responsible for:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li>Providing accurate and complete information during registration</li>
              <li>Maintaining the security of your account credentials</li>
              <li>All activities that occur under your account</li>
              <li>Notifying us immediately of any unauthorized use</li>
              <li>Ensuring your account information is kept up to date</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Acceptable Use</h2>
            <p className="text-gray-600 mb-4">
              You agree to use our services only for lawful purposes and in accordance with these terms. You agree not to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li>Use the services for any illegal or unauthorized purpose</li>
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe upon the rights of others</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with or disrupt the services</li>
              <li>Upload or transmit harmful code or content</li>
              <li>Use the services to harass, abuse, or harm others</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Intellectual Property</h2>
            <p className="text-gray-600 mb-4">
              Our services and all content, features, and functionality are owned by YummiQ and are protected by copyright, trademark, and other intellectual property laws.
              You may not reproduce, distribute, modify, or create derivative works without our express written consent.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Privacy and Data Protection</h2>
            <p className="text-gray-600 mb-4">
              Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these terms by reference.
              By using our services, you consent to the collection and use of information as described in our Privacy Policy.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Service Availability</h2>
            <p className="text-gray-600 mb-4">
              We strive to provide reliable and continuous service, but we do not guarantee that our services will be available at all times.
              We may temporarily suspend or discontinue services for maintenance, updates, or other reasons. We will provide reasonable notice when possible.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Limitation of Liability</h2>
            <p className="text-gray-600 mb-4">
              To the maximum extent permitted by law, YummiQ and its affiliates shall not be liable for any damages arising from the use of our services, including but not limited to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li>Direct, indirect, incidental, or consequential damages</li>
              <li>Loss of profits, data, or business opportunities</li>
              <li>Service interruptions or data loss</li>
              <li>Third-party actions or content</li>
              <li>Security breaches or unauthorized access</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Indemnification</h2>
            <p className="text-gray-600 mb-4">
              You agree to indemnify and hold harmless YummiQ and its affiliates, employees, agents, and licensors from any claims, damages, or expenses arising from:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li>Your use of our services</li>
              <li>Your violation of these terms</li>
              <li>Your violation of any third-party rights</li>
              <li>Any content you upload or transmit</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Termination</h2>
            <p className="text-gray-600 mb-4">
              We may terminate or suspend your access to our services at any time, with or without cause, with or without notice.
              You may also terminate your account at any time by contacting us. Upon termination, your right to use the services will cease immediately.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Governing Law</h2>
            <p className="text-gray-600 mb-4">
              These terms shall be governed by and construed in accordance with the laws of the People's Republic of China.
              Any disputes arising from these terms shall be resolved through negotiation, mediation, or arbitration as appropriate.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Changes to Terms</h2>
            <p className="text-gray-600 mb-4">
              We reserve the right to modify these terms at any time. We will notify you of any material changes by posting the updated terms on our website
              or sending you an email. Your continued use of our services after such changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">13. Contact Information</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong> legal@yummiq.com
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Phone:</strong> +86 400-123-4567
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Address:</strong> Zhangjiang Hi-Tech Park, Pudong New Area, Shanghai, China
              </p>
              <p className="text-gray-700">
                <strong>Legal Department:</strong> legal@yummiq.com
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
} 