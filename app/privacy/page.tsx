import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - YummiQ',
  description: 'YummiQ privacy policy, explaining how we collect, use and protect your personal information',
}

export default function PrivacyPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
          
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-8">
            <p className="text-blue-700">
              <strong>Last updated:</strong> January 1, 2024
            </p>
          </div>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Information Collection</h2>
            <p className="text-gray-600 mb-4">
              We collect information that you actively provide to us, as well as information that is automatically collected when you use our products and services.
            </p>
            
            <h3 className="text-xl font-medium text-gray-900 mb-3">1.1 Information You Provide</h3>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li>Name, email address, and phone number provided when registering an account</li>
              <li>Content and data uploaded when using our products</li>
              <li>Feedback and comments provided when contacting us</li>
              <li>Information provided when participating in surveys or activities</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-900 mb-3">1.2 Automatically Collected Information</h3>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li>Device information: device model, operating system version, unique device identifiers</li>
              <li>Usage data: usage time, feature usage frequency, error logs</li>
              <li>Network information: IP address, network type, connection quality</li>
              <li>Location information: approximate location information collected with your authorization</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Information Usage</h2>
            <p className="text-gray-600 mb-4">
              We use the collected information for the following purposes:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li>To provide, maintain, and improve our products and services</li>
              <li>To process your requests and provide customer support</li>
              <li>To send service notifications, updates, and security alerts</li>
              <li>To conduct data analysis to improve user experience</li>
              <li>To prevent fraud and ensure account security</li>
              <li>To comply with legal and regulatory requirements</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Information Sharing</h2>
            <p className="text-gray-600 mb-4">
              We do not sell, rent, or trade your personal information. We may share your information in the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li>With your explicit consent</li>
              <li>With our service providers who help us provide services</li>
              <li>To comply with laws, regulations, or government requirements</li>
              <li>To protect our rights, property, or safety</li>
              <li>In the event of a business transfer or merger (we will ensure information continues to be protected)</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Data Security</h2>
            <p className="text-gray-600 mb-4">
              We implement industry-standard security measures to protect your personal information:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li>Using encryption technology to protect data transmission and storage</li>
              <li>Implementing access controls and authentication mechanisms</li>
              <li>Conducting regular security audits and vulnerability scans</li>
              <li>Providing data protection training to employees</li>
              <li>Establishing data breach emergency response mechanisms</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Your Rights</h2>
            <p className="text-gray-600 mb-4">
              Under applicable laws and regulations, you have the following rights:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li>Access and view your personal information that we hold</li>
              <li>Correct inaccurate or incomplete personal information</li>
              <li>Delete your personal information (under specific conditions)</li>
              <li>Restrict or object to the processing of your personal information</li>
              <li>Data portability (obtain your data in a structured format)</li>
              <li>Withdraw consent (if processing is based on your consent)</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Cookies and Similar Technologies</h2>
            <p className="text-gray-600 mb-4">
              We use cookies and similar technologies to improve user experience, analyze website usage, and provide personalized content.
              You can manage cookie preferences through your browser settings.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Children's Privacy</h2>
            <p className="text-gray-600 mb-4">
              Our products and services are not directed to children under 13 years of age. If we discover that we have collected personal information from children,
              we will immediately delete such information. If you believe we may have collected information from children, please contact us.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. International Data Transfers</h2>
            <p className="text-gray-600 mb-4">
              Your information may be transferred to servers outside of China for processing. We ensure that these transfers comply with
              applicable data protection laws and regulations, and take appropriate security measures to protect your information.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Privacy Policy Updates</h2>
            <p className="text-gray-600 mb-4">
              We may update this privacy policy from time to time. For significant changes, we will notify you via email or website notification.
              We recommend that you regularly review this policy to understand how we handle your information.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions, comments, or complaints about this privacy policy, please contact us through the following methods:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong> privacy@yummiq.com
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Phone:</strong> +86 400-123-4567
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Address:</strong> Zhangjiang Hi-Tech Park, Pudong New Area, Shanghai, China
              </p>
              <p className="text-gray-700">
                <strong>Data Protection Officer:</strong> dpo@yummiq.com
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
} 