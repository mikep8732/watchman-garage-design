import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { siteConfig } from "@/config/siteConfig";

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        <section className="section-container">
          <div className="max-w-4xl mx-auto prose prose-gray dark:prose-invert">
            <h1 className="section-title text-center mb-8">Privacy Policy</h1>
            <p className="text-center text-muted-foreground mb-12">Watchman Garage Doors LLC</p>

            <p>
              This Privacy Policy explains how Watchman Garage Doors LLC ("Watchman Garage Doors LLC," "we," "us," or "our") collects, uses, shares, and protects your information when you interact with us—whether through our website, phone, text message (SMS), email, social media, or in-person service visits.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">1) Who This Policy Applies To</h2>
            <p>This policy applies to information we collect from:</p>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>Website visitors</li>
              <li>Customers and prospective customers</li>
              <li>People who call, text, email, or message us</li>
              <li>People who request quotes, schedule service, or receive service</li>
            </ul>

            <h2 className="text-xl font-bold mt-8 mb-4">2) Information We Collect</h2>

            <h3 className="text-lg font-semibold mt-6 mb-3">A) Information you provide to us</h3>
            <p>We may collect:</p>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
              <li><strong>Contact information:</strong> name, phone number, email address</li>
              <li><strong>Service address:</strong> address where service is requested or performed</li>
              <li><strong>Scheduling details:</strong> appointment preferences, access notes (e.g., gate codes), photos you send us</li>
              <li><strong>Service details:</strong> garage door/opener issues, equipment details, estimates, invoices, warranties</li>
              <li><strong>Communication content:</strong> messages, emails, call notes, and any information you share with us</li>
              <li><strong>Payment-related information:</strong> if you pay by card or electronic method, your payment is typically processed by a third-party payment processor (we may receive confirmation and limited details like last 4 digits, payment status, and transaction ID)</li>
            </ul>

            <h3 className="text-lg font-semibold mt-6 mb-3">B) Information collected automatically (website & online)</h3>
            <p>If you use our website or online services, we may collect:</p>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
              <li><strong>Device and usage data:</strong> IP address, browser type, pages viewed, time spent, referring/exit pages</li>
              <li><strong>Cookies and similar technologies:</strong> used for site functionality, analytics, and advertising (where applicable)</li>
            </ul>

            <h3 className="text-lg font-semibold mt-6 mb-3">C) Information from third parties</h3>
            <p>We may receive information from:</p>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>Advertising platforms (e.g., leads from ads)</li>
              <li>Scheduling tools (if used)</li>
              <li>Payment processors</li>
              <li>Review platforms (if you leave a review)</li>
              <li>Social media (if you message or interact with our pages)</li>
            </ul>

            <h2 className="text-xl font-bold mt-8 mb-4">3) How We Use Your Information</h2>
            <p>We use information to:</p>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>Provide estimates, schedule service, and complete repairs/installs</li>
              <li>Communicate about appointments, arrivals, delays, and follow-ups</li>
              <li>Send invoices, receipts, and warranty information</li>
              <li>Improve our services, training, and customer experience</li>
              <li>Respond to questions, complaints, or requests</li>
              <li>Prevent fraud, protect safety, and enforce our policies</li>
              <li>Comply with legal, tax, and regulatory obligations</li>
            </ul>

            <h2 className="text-xl font-bold mt-8 mb-4">4) How We Share Your Information</h2>
            <p>We do not sell your personal information in the traditional sense. We may share information in these situations:</p>

            <h3 className="text-lg font-semibold mt-6 mb-3">A) Service providers (vendors)</h3>
            <p>We may share information with vendors who help us operate, such as:</p>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>Payment processors</li>
              <li>Website hosting and analytics providers</li>
              <li>Scheduling/CRM tools</li>
              <li>Email and texting providers</li>
              <li>Call/voicemail providers</li>
            </ul>
            <p className="text-muted-foreground">These vendors are permitted to use your information only to provide services to us.</p>

            <h3 className="text-lg font-semibold mt-6 mb-3">B) Legal and safety</h3>
            <p>We may disclose information if required to:</p>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>Comply with law, court orders, or legal process</li>
              <li>Respond to lawful requests from public authorities</li>
              <li>Protect our rights, property, customers, or the public</li>
            </ul>

            <h3 className="text-lg font-semibold mt-6 mb-3">C) Business transfers</h3>
            <p className="text-muted-foreground">
              If Watchman Garage Doors LLC is involved in a merger, acquisition, financing, reorganization, or sale of assets, information may be transferred as part of that transaction.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">5) Text Messages (SMS) and Phone Calls</h2>
            <p>If you provide your phone number, we may contact you by call or text for:</p>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>Appointment confirmation, reminders, and updates</li>
              <li>Service-related communication (e.g., quote approvals, arrival windows)</li>
              <li>Customer support</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Message frequency may vary. Standard message and data rates may apply depending on your carrier.
            </p>
            <p className="text-muted-foreground mt-4">
              If we send marketing texts (optional), you can opt out at any time by replying STOP (or using another opt-out method described in the message). Operational/service texts may still be sent when necessary for your appointment or service.
            </p>
            <p className="text-muted-foreground mt-4">
              <strong>Call recording:</strong> If we record calls for quality, training, or documentation, we will follow applicable law (some states require consent).
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">6) Cookies and Analytics</h2>
            <p className="text-muted-foreground">
              We may use cookies and analytics tools to understand website usage and improve performance. You can control cookies through your browser settings and, where available, our cookie/consent tools. Disabling cookies may affect site functionality.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">7) Your Choices and Rights</h2>
            <p>Depending on where you live, you may have rights such as:</p>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>Access to the personal information we hold about you</li>
              <li>Correction of inaccurate information</li>
              <li>Deletion of certain information (subject to legal/contract requirements)</li>
              <li>Opt-out of marketing communications</li>
            </ul>
            <p className="text-muted-foreground mt-4">To request any of the above, contact us using the information in Section 12.</p>

            <h2 className="text-xl font-bold mt-8 mb-4">8) Data Retention</h2>
            <p>We keep personal information only as long as reasonably necessary to:</p>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>Provide services and support</li>
              <li>Maintain business records (e.g., invoices, warranties)</li>
              <li>Comply with legal and tax requirements</li>
              <li>Resolve disputes and enforce agreements</li>
            </ul>

            <h2 className="text-xl font-bold mt-8 mb-4">9) Data Security</h2>
            <p className="text-muted-foreground">
              We use reasonable administrative, technical, and physical safeguards designed to protect your information. However, no method of transmission or storage is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">10) Children's Privacy</h2>
            <p className="text-muted-foreground">
              Our services are not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe a child provided us personal information, contact us and we will take appropriate steps to delete it.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">11) Third-Party Links</h2>
            <p className="text-muted-foreground">
              Our website or messages may include links to third-party sites (e.g., manufacturers, payment pages, social media). We are not responsible for the privacy practices of those third parties.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">12) Contact Us</h2>
            <p className="text-muted-foreground">
              If you have questions about this Privacy Policy or want to make a privacy request, contact:
            </p>
            <div className="mt-4 p-4 bg-card rounded-lg border border-border">
              <p className="font-semibold">Watchman Garage Doors LLC</p>
              <p className="text-muted-foreground">Email: {siteConfig.email}</p>
              <p className="text-muted-foreground">Phone: {siteConfig.phone}</p>
            </div>

            <h2 className="text-xl font-bold mt-8 mb-4">13) Changes to This Privacy Policy</h2>
            <p className="text-muted-foreground">
              We may update this policy from time to time. The "Last updated" date at the top reflects the most recent changes. If changes are significant, we may provide additional notice (for example, by posting on our website).
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomCTA />
    </div>
  );
};

export default PrivacyPolicyPage;
