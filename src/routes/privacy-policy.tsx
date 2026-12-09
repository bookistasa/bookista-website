import { createFileRoute, Link } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";
import logo from "@/assets/header-logo.svg.asset.json";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy - Bookista" },
      { name: "description", content: "Bookista's privacy policy explains how we collect, use, store, and protect personal data." },
      { property: "og:title", content: "Privacy Policy - Bookista" },
      { property: "og:description", content: "Bookista's privacy policy explains how we collect, use, store, and protect personal data." },
      { property: "og:url", content: "https://bookista.sa/privacy-policy" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "https://bookista.sa/privacy-policy" }],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  const { t } = useT();

  return (
    <div className="min-h-screen bg-white text-ink">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border/50 px-6 md:px-10 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center" aria-label="Bookista">
          <img src={logo.url} alt="Bookista" className="h-8 md:h-10 w-auto" />
        </Link>
        <Link
          to="/"
          className="text-xs uppercase tracking-[0.2em] border border-ink/40 rounded-full px-4 py-2 hover:bg-ink hover:text-white transition-colors"
        >
          {t("privacy_back_home")}
        </Link>
      </header>

      <main className="max-w-[920px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <h1 className="font-display text-4xl md:text-6xl mb-4">{t("privacy_title")}</h1>
        <p className="text-sm text-muted-foreground mb-12">{t("privacy_last_updated")}</p>

        <article className="prose prose-lg max-w-none text-foreground/90 leading-relaxed">
          <p className="text-lg">
            This Privacy Policy explains how <em>Al-Miftah Al-Nadir Information Systems Technology Company</em>, the owner and operator of the <strong>Bookista</strong> brand (“Bookista”, “we”, “us”, or “our”), collects, uses, stores, shares, and protects personal data when you use our website, platform, advertisements, lead forms, communication channels, and related services.
          </p>
          <p>
            Bookista operates as a platform that connects clients with creative professionals and service providers, including photographers, videographers, designers, editors, and other creative specialists.
          </p>
          <p>
            By using our website, submitting your information, creating an account, requesting a project, joining as a creator, communicating with us, or submitting a lead form through LinkedIn or any other advertising platform, you acknowledge that you have read and understood this Privacy Policy.
          </p>

          <h2 className="font-display text-2xl mt-12 mb-4">1. Who We Are</h2>
          <p>
            Bookista is owned by:
          </p>
          <p>
            <em>Al-Miftah Al-Nadir Information Systems Technology Company</em><br />
            Kingdom of Saudi Arabia<br />
            Website: <a href="https://bookista.sa" className="underline underline-offset-4 hover:text-pink">https://bookista.sa</a><br />
            Email: <a href="mailto:info@bookista.sa" className="underline underline-offset-4 hover:text-pink">info@bookista.sa</a>
          </p>
          <p>
            For the purposes of applicable personal data protection laws, Bookista is responsible for determining how and why your personal data is collected and processed in connection with our services.
          </p>

          <h2 className="font-display text-2xl mt-12 mb-4">2. Personal Data We Collect</h2>
          <p>The personal data we collect depends on how you interact with Bookista.</p>

          <h3 className="font-semibold text-lg mt-6 mb-2">A. Information We Collect from Clients</h3>
          <p>When you request a project, contact us, submit a form, or communicate with our team, we may collect:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Company name</li>
            <li>Job title</li>
            <li>City or location</li>
            <li>Project type</li>
            <li>Project date and time</li>
            <li>Event or project location</li>
            <li>Budget range</li>
            <li>Service requirements</li>
            <li>Uploaded briefs, documents, images, or references</li>
            <li>Communication history with Bookista</li>
            <li>Payment and invoice-related information</li>
            <li>Any other information you choose to share with us</li>
          </ul>

          <h3 className="font-semibold text-lg mt-6 mb-2">B. Information We Collect from Creators and Service Providers</h3>
          <p>When you apply to join Bookista as a creator, freelancer, professional, or service provider, we may collect:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>City or location</li>
            <li>Portfolio links</li>
            <li>Social media links</li>
            <li>Service categories</li>
            <li>Work samples</li>
            <li>Experience level</li>
            <li>Availability</li>
            <li>Pricing information</li>
            <li>Identification or verification information, when required</li>
            <li>Bank or payment information, when required for payouts</li>
            <li>Commercial registration, tax, or invoicing information, when applicable</li>
            <li>Communication history with Bookista</li>
            <li>Ratings, reviews, performance notes, or project feedback</li>
          </ul>

          <h3 className="font-semibold text-lg mt-6 mb-2">C. Information Collected Through LinkedIn Lead Gen Forms</h3>
          <p>If you submit your information through a LinkedIn Lead Gen Form connected to a Bookista advertisement, we may collect information such as:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Company name</li>
            <li>Job title</li>
            <li>Industry</li>
            <li>Form responses</li>
            <li>Project or service interest</li>
          </ul>
          <p>
            We use this information to contact you regarding your inquiry, project request, interest in Bookista’s services, or related business opportunities.
          </p>

          <h3 className="font-semibold text-lg mt-6 mb-2">D. Information Collected Automatically</h3>
          <p>When you visit our website or use our platform, we may automatically collect certain technical information, including:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>IP address</li>
            <li>Browser type</li>
            <li>Device type</li>
            <li>Operating system</li>
            <li>Pages visited</li>
            <li>Time spent on pages</li>
            <li>Referring website or campaign source</li>
            <li>Cookies and similar tracking information</li>
            <li>General usage and performance data</li>
          </ul>
          <p>This information helps us improve our website, platform, marketing, security, and user experience.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">3. How We Collect Personal Data</h2>
          <p>We may collect personal data through:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>The Bookista website</li>
            <li>Project request forms</li>
            <li>Creator application forms</li>
            <li>LinkedIn Lead Gen Forms</li>
            <li>Paid advertising campaigns</li>
            <li>WhatsApp conversations</li>
            <li>Email communication</li>
            <li>Phone calls</li>
            <li>Social media messages</li>
            <li>Platform account creation</li>
            <li>Project briefs and uploaded files</li>
            <li>Payment and invoicing processes</li>
            <li>Customer support interactions</li>
            <li>Referrals or business introductions</li>
            <li>Analytics and tracking tools</li>
          </ul>

          <h2 className="font-display text-2xl mt-12 mb-4">4. Why We Use Your Personal Data</h2>
          <p>We use personal data for clear business and service-related purposes, including:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Responding to inquiries and requests</li>
            <li>Preparing quotations and proposals</li>
            <li>Managing project requests</li>
            <li>Matching clients with suitable creative professionals</li>
            <li>Coordinating project details between clients and creators</li>
            <li>Creating and managing user accounts</li>
            <li>Verifying creator or service provider information</li>
            <li>Processing payments, invoices, and payouts</li>
            <li>Providing customer support</li>
            <li>Managing client relationships</li>
            <li>Following up on sales or partnership opportunities</li>
            <li>Sending relevant service updates or marketing communications</li>
            <li>Improving our website, platform, and customer experience</li>
            <li>Measuring advertising and campaign performance</li>
            <li>Preventing fraud, misuse, or platform bypassing</li>
            <li>Enforcing our Terms and Conditions</li>
            <li>Complying with legal, accounting, tax, regulatory, or contractual obligations</li>
            <li>Protecting the rights, safety, and interests of Bookista, our users, clients, creators, and partners</li>
          </ul>
          <p>We do not collect personal data without a clear purpose.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">5. Legal Basis for Processing</h2>
          <p>We process personal data when there is a valid legal or business reason to do so under applicable laws and regulations.</p>
          <p>This may include:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Your consent, such as when you submit a form or request to be contacted</li>
            <li>The need to perform a service or contract with you</li>
            <li>The need to respond to your project request or creator application</li>
            <li>Compliance with legal, tax, accounting, or regulatory obligations</li>
            <li>Protecting Bookista, our users, clients, creators, and platform from fraud, misuse, or legal claims</li>
            <li>Other lawful purposes permitted under applicable personal data protection laws</li>
          </ul>
          <p>Where consent is required, you may withdraw your consent by contacting us, subject to any legal or contractual requirements that may still apply.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">6. How We Share Personal Data</h2>
          <p>We do not sell your personal data.</p>
          <p>We may share personal data only when necessary for our business, services, operations, or legal obligations.</p>

          <h3 className="font-semibold text-lg mt-6 mb-2">A. Bookista Team Members</h3>
          <p>Our internal team may access your information to manage inquiries, sales, project coordination, customer support, operations, finance, and platform administration.</p>

          <h3 className="font-semibold text-lg mt-6 mb-2">B. Creative Professionals and Service Providers</h3>
          <p>If you are a client, we may share necessary project details with selected creators or service providers to help prepare quotations, confirm availability, or deliver the requested service.</p>
          <p>This may include information such as project type, date, location, brief, requirements, and client contact details when needed for project execution.</p>

          <h3 className="font-semibold text-lg mt-6 mb-2">C. Clients</h3>
          <p>If you are a creator or service provider, we may share relevant professional information with clients, such as your name, portfolio, service category, work samples, availability, pricing, and project-related details.</p>

          <h3 className="font-semibold text-lg mt-6 mb-2">D. Technology and Business Tools</h3>
          <p>We may use trusted third-party tools to operate our business, including:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Website hosting providers</li>
            <li>CRM systems</li>
            <li>Email tools</li>
            <li>Marketing platforms</li>
            <li>Analytics tools</li>
            <li>Payment providers</li>
            <li>Accounting and invoicing tools</li>
            <li>Cloud storage services</li>
            <li>Communication tools such as email or WhatsApp-related business services</li>
          </ul>
          <p>These providers may process personal data only as needed to support Bookista’s operations.</p>

          <h3 className="font-semibold text-lg mt-6 mb-2">E. Legal, Regulatory, or Government Authorities</h3>
          <p>We may disclose personal data if required by law, court order, government request, regulatory obligation, legal claim, or to protect the rights and safety of Bookista and others.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">7. Payments and Financial Information</h2>
          <p>When payments, invoices, or payouts are processed through Bookista, we may collect or process payment-related information such as:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Billing name</li>
            <li>Invoice details</li>
            <li>Payment status</li>
            <li>Transaction reference</li>
            <li>Bank or payout information for creators, when required</li>
            <li>Tax or commercial information, when applicable</li>
          </ul>
          <p>Bookista may use third-party payment providers or financial service providers to process payments securely. We do not intentionally store full card details unless this is handled securely by an authorized payment provider.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">8. Marketing Communications</h2>
          <p>We may use your contact information to send relevant updates about Bookista’s services, project opportunities, creator opportunities, promotions, platform updates, or business communications.</p>
          <p>You may request to stop receiving marketing communications at any time by contacting us at:</p>
          <p><a href="mailto:info@bookista.sa" className="underline underline-offset-4 hover:text-pink">info@bookista.sa</a></p>
          <p>Even if you opt out of marketing communications, we may still contact you regarding active projects, transactions, account matters, legal notices, or service-related updates.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">9. Cookies and Tracking Technologies</h2>
          <p>Bookista may use cookies and similar technologies to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Improve website functionality</li>
            <li>Remember user preferences</li>
            <li>Understand website usage</li>
            <li>Measure marketing campaign performance</li>
            <li>Improve advertising relevance</li>
            <li>Analyze traffic sources</li>
            <li>Protect the website and platform from misuse</li>
          </ul>
          <p>You can control cookies through your browser settings. However, disabling cookies may affect some website features or user experience.</p>
          <h3 className="font-semibold text-lg mt-6 mb-2">LinkedIn advertising measurement / قياس إعلانات LinkedIn</h3>
          <p>We use the LinkedIn Insight Tag (partner ID 8300449) to measure page visits for advertising performance, campaign optimization, audience insights and remarketing. LinkedIn may receive your IP address, browser and device information, a timestamp, advertising cookie identifiers and a sanitized page URL. LinkedIn may associate this activity with its members. Advertising measurement is separate from analytics permission.</p>
          <p>The tag runs in an isolated frame with no access to Bookista contact forms, form contents, page text or the website's storage. We do not send names, email addresses, phone numbers, project briefs or customer matching data to LinkedIn. Query strings and URL fragments are removed before page URLs are shared. The isolation prevents first-party identifier storage and may reduce LinkedIn attribution and audience matching.</p>
          <p>Every visitor is asked to choose analytics and advertising permission separately. LinkedIn loads only after advertising acceptance, wherever you are. Rejection and Global Privacy Control block LinkedIn everywhere. You can change or withdraw choices through the permanent Cookie settings link at the bottom of every page. Withdrawal immediately removes the isolated tag; it does not undo data already received by LinkedIn or remove LinkedIn's own third-party cookies. Those cookies can be managed in your browser and LinkedIn settings.</p>
          <p>Our visitor analytics counts page visits without cookies or identifying you. Analytics permission controls click measurement worldwide, but basic page visits, performance and errors continue to be counted. The hosting service sets a strictly necessary cookie to keep a visit on the same website version. Your choices and dated notice-version history are stored locally in your browser, not sent as contact information. Acceptances last 365 days; refusals last 183 days, after which the banner asks again without automatically re-enabling refused tracking.</p>
          <div lang="ar" dir="rtl">
            <p>نستخدم وسم LinkedIn Insight لقياس زيارات الصفحات وأداء الإعلانات وتحسين الحملات وفهم الجمهور وإعادة الاستهداف. قد تتلقى LinkedIn عنوان الإنترنت ومعلومات المتصفح والجهاز ووقت الزيارة ومعرّفات ملفات الارتباط الإعلانية ورابط الصفحة بعد حذف معاملات الرابط وأجزائه. وقد تربط هذه المعلومات بحسابات أعضائها.</p>
            <p>يعمل الوسم داخل إطار معزول لا يصل إلى نماذج التواصل أو محتوياتها أو نصوص الموقع أو مساحة تخزينه. لا نرسل الأسماء أو البريد الإلكتروني أو أرقام الهاتف أو تفاصيل المشاريع أو بيانات مطابقة العملاء. قد يقلل العزل من دقة الإسناد الإعلاني ومطابقة الجمهور.</p>
            <p>نطلب من كل زائر تحديد موافقته على التحليلات والإعلانات بشكل منفصل. لا يتم تحميل LinkedIn إلا بعد قبول الإعلانات، في كل البلدان. يوقف الرفض وإشارة الخصوصية في المتصفح وسم LinkedIn. يمكنك تعديل خياراتك أو سحبها من الرابط الدائم أسفل كل صفحة. يزيل السحب الوسم فورًا، لكنه لا يحذف البيانات التي تلقتها LinkedIn سابقًا أو ملفات ارتباطها، التي يمكنك إدارتها من المتصفح وإعدادات LinkedIn.</p>
            <p>تحسب تحليلات الموقع زيارات الصفحات دون ملفات ارتباط ودون تحديد هويتك. تتحكم موافقة التحليلات في قياس النقرات عالميًا، بينما يستمر حساب الزيارات الأساسية والأداء والأخطاء. يستخدم المستضيف ملف ارتباط ضروريًا لاستقرار نسخة الموقع خلال الزيارة. تُحفظ خياراتك وسجلّ تاريخها ونسخة إشعار الخصوصية محليًا في متصفحك. تستمر الموافقة ٣٦٥ يومًا والرفض ١٨٣ يومًا، ثم يُطلب الاختيار مجددًا دون تشغيل التتبع المرفوض تلقائيًا.</p>
          </div>
          <p><a href="https://www.linkedin.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline">LinkedIn Privacy Policy</a></p>

          <h2 className="font-display text-2xl mt-12 mb-4">10. Data Storage and International Processing</h2>
          <p>Bookista may store and process personal data using secure systems, servers, cloud platforms, communication tools, and business software.</p>
          <p>Some of these systems or providers may be located outside the Kingdom of Saudi Arabia. When personal data is transferred, stored, or processed outside Saudi Arabia, we take reasonable steps to ensure that such processing is carried out in accordance with applicable personal data protection laws and for legitimate business or operational purposes.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">11. Data Retention</h2>
          <p>We keep personal data only for as long as necessary for the purposes described in this Privacy Policy.</p>
          <p>Retention periods may depend on:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>The type of information</li>
            <li>The nature of the client or creator relationship</li>
            <li>Active or past projects</li>
            <li>Legal, tax, accounting, or regulatory requirements</li>
            <li>Dispute resolution needs</li>
            <li>Fraud prevention and platform protection</li>
            <li>Business recordkeeping requirements</li>
          </ul>
          <p>When personal data is no longer needed, we will take reasonable steps to delete, anonymize, archive, or securely destroy it, unless we are legally required or permitted to keep it for a longer period.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">12. Data Security</h2>
          <p>We take reasonable technical, administrative, and organizational measures to protect personal data from unauthorized access, misuse, loss, disclosure, alteration, or destruction.</p>
          <p>These measures may include:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Access controls</li>
            <li>Internal confidentiality practices</li>
            <li>Secure storage tools</li>
            <li>Limited access based on business need</li>
            <li>Account and credential protection</li>
            <li>Monitoring for misuse or unauthorized activity</li>
            <li>Use of trusted technology providers</li>
          </ul>
          <p>However, no website, platform, email, or digital transmission method can be guaranteed to be completely secure. Users are responsible for protecting their own account credentials and notifying us if they suspect unauthorized access.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">13. Your Rights</h2>
          <p>Subject to applicable laws and regulations, you may have the right to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Know what personal data we collect about you</li>
            <li>Request access to your personal data</li>
            <li>Request correction of inaccurate or incomplete personal data</li>
            <li>Request deletion or destruction of your personal data when legally permitted</li>
            <li>Withdraw consent where processing is based on consent</li>
            <li>Object to certain uses of your personal data, where applicable</li>
            <li>Request that we stop sending marketing communications</li>
            <li>Ask questions or submit a complaint about how your personal data is handled</li>
          </ul>
          <p>To exercise any of these rights, please contact us at:</p>
          <p><a href="mailto:info@bookista.sa" className="underline underline-offset-4 hover:text-pink">info@bookista.sa</a></p>
          <p>We may need to verify your identity before processing certain requests.</p>
          <p>Some requests may be limited by legal, contractual, accounting, security, or operational requirements.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">14. Creator and Provider Data</h2>
          <p>If you join Bookista as a creator, freelancer, professional, or service provider, you understand that some of your professional information may be shown or shared with potential clients as part of Bookista’s service.</p>
          <p>This may include your name, portfolio, service category, past work, city, availability, pricing, and project-related performance information.</p>
          <p>Bookista may also use creator data to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Evaluate applications</li>
            <li>Match creators with suitable projects</li>
            <li>Manage bookings and project delivery</li>
            <li>Process payouts</li>
            <li>Monitor quality</li>
            <li>Prevent fraud or platform bypassing</li>
            <li>Enforce Bookista’s Terms and Conditions</li>
          </ul>

          <h2 className="font-display text-2xl mt-12 mb-4">15. Client Project Data</h2>
          <p>If you submit a project request, Bookista may use and share necessary project information to help fulfill your request.</p>
          <p>This may include:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Project brief</li>
            <li>Event or project location</li>
            <li>Date and time</li>
            <li>Service requirements</li>
            <li>Budget range</li>
            <li>Brand references or files</li>
            <li>Contact information</li>
            <li>Project communication</li>
          </ul>
          <p>We use this information to understand your needs, recommend suitable creators, prepare quotations, manage delivery, and provide support.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">16. Third-Party Links and Platforms</h2>
          <p>Our website, advertisements, or communication channels may include links to third-party websites, platforms, or services.</p>
          <p>Bookista is not responsible for the privacy practices, content, security, or policies of third-party websites or platforms, including LinkedIn, payment providers, social media platforms, or external portfolio websites.</p>
          <p>We encourage you to review the privacy policies of any third-party services you use.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">17. Children’s Data</h2>
          <p>Bookista’s services are intended for businesses, clients, creators, and professional users. We do not knowingly collect personal data from children.</p>
          <p>If we become aware that we have collected personal data from a child without proper authorization, we will take reasonable steps to delete the information.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">18. Accuracy of Information</h2>
          <p>You are responsible for providing accurate, complete, and up-to-date information when using Bookista, submitting forms, requesting projects, or joining as a creator.</p>
          <p>If your information changes, you may contact us to update it.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">19. Fraud Prevention and Platform Protection</h2>
          <p>Bookista may process personal data to detect, prevent, investigate, or respond to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Fraud</li>
            <li>Misuse of the platform</li>
            <li>Unauthorized account access</li>
            <li>Attempts to bypass the platform</li>
            <li>Payment issues</li>
            <li>False information</li>
            <li>Policy violations</li>
            <li>Legal claims or disputes</li>
            <li>Security threats</li>
          </ul>
          <p>This is necessary to protect Bookista, our clients, creators, platform, and business operations.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">20. Updates to This Privacy Policy</h2>
          <p>We may update this Privacy Policy from time to time to reflect changes in our services, operations, legal requirements, or data practices.</p>
          <p>When we update this Privacy Policy, we will revise the “Last Updated” date at the top of this page.</p>
          <p>Your continued use of Bookista after updates are published means that you acknowledge the updated Privacy Policy.</p>

          <h2 className="font-display text-2xl mt-12 mb-4">21. Contact Us</h2>
          <p>If you have any questions, requests, or concerns about this Privacy Policy or how Bookista handles personal data, you can contact us at:</p>
          <p>
            <strong>Bookista</strong><br />
            Al-Miftah Al-Nadir Information Systems Technology Company<br />
            Kingdom of Saudi Arabia<br />
            Website: <a href="https://bookista.sa" className="underline underline-offset-4 hover:text-pink">https://bookista.sa</a><br />
            Email: <a href="mailto:info@bookista.sa" className="underline underline-offset-4 hover:text-pink">info@bookista.sa</a>
          </p>
        </article>
      </main>

      <footer className="bg-ink text-white px-6 md:px-10 py-12">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs uppercase tracking-[0.25em]">
          <div className="text-white/80">{t("contact_rights")}</div>
          <Link to="/" className="text-white/90 hover:text-white">{t("privacy_home")}</Link>
        </div>
      </footer>
    </div>
  );
}
