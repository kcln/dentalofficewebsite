/* ════════════════════════════════════════════════════════════════
   GROUP-LEVEL STANDALONE PAGES (shared across offices)
   These mirror the reference site's information architecture:
   Financing & Insurance, New Patients, Advanced Technology, Tour,
   Careers, Smile Gallery. Copy is original; office values interpolate.
   ════════════════════════════════════════════════════════════════ */

export interface ContentSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface ContentPage {
  slug: string;
  nav: string;          // short nav label
  eyebrow: string;
  title: string;        // may contain <em>
  lede: string;
  description?: string; // meta description (~150 chars)
  sections: ContentSection[];
  cta: string;
  icon: string;
}

export const PAGES: ContentPage[] = [
  {
    slug: 'financing',
    nav: 'Financing & Insurance',
    eyebrow: 'Affordability',
    title: 'Care that fits your <em>budget</em>.',
    lede: "Great dentistry shouldn't be out of reach. We accept most insurance, file the paperwork for you, and offer financing so you can start care now and pay over time.",
    description: 'Dental financing and insurance in Tracy, CA. In-network with most PPO plans including Delta Dental, Cigna, MetLife, Aetna, and Guardian, plus CareCredit options.',
    icon: 'wallet',
    sections: [
      { heading: 'Insurance, handled for you', body: ['We’re in-network with most PPO plans including Delta Dental, Cigna, MetLife, Aetna, and Guardian, and we file your claims directly so you get the most from your benefits without the paperwork headache. Not sure what you’re covered for? Bring your card and we’ll walk you through it before any treatment begins.'],
        bullets: ['In-network with most PPO plans — Delta Dental, Cigna, MetLife, Aetna, Guardian, and more', 'We file claims on your behalf', 'Clear estimate before we start'] },
      { heading: 'Flexible financing', body: ['Through trusted partners like CareCredit and our in-house membership plan, you can break treatment into low monthly payments — often with interest-free terms. To give you a sense of what’s possible, implants can start from around $199/mo with approved financing. That’s an example, not a quote — ask us and we’ll price your exact treatment plan before you commit to anything.'],
        bullets: ['0%-interest options available through CareCredit (on approved credit)', 'In-house membership plan for the uninsured', 'Example: implants from around $199/mo with approved financing — ask us for an exact quote'] },
      { heading: 'No-surprise pricing', body: ['You’ll always see the full cost of treatment before we begin — no hidden fees, no pressure. Honest, upfront pricing is part of how we earn your trust.'] },
    ],
    cta: 'Ask about your options',
  },
  {
    slug: 'new-patients',
    nav: 'New Patients',
    eyebrow: 'Your First Visit',
    title: 'What to expect when <em>you</em> arrive.',
    lede: 'From the moment you walk in, everything is designed around your comfort. Here’s exactly what your first visit looks like — no surprises.',
    description: 'New to Valley View Dental in Tracy, CA? See exactly what your first visit includes — online forms, a gentle comprehensive exam, digital X-rays, and a clear plan.',
    icon: 'clipboard-check',
    sections: [
      { heading: 'Before you arrive', body: ['Save time by completing your new-patient forms online ahead of your visit. Bring your ID, insurance card (if you have one), and a list of any medications.'],
        bullets: ['Online forms before you come in', 'Bring ID and insurance card', 'Arrive 10 minutes early'] },
      { heading: 'Your first appointment', body: ['We start by listening. You’ll get a gentle, comprehensive exam with digital X-rays, an oral-cancer screening, and a cleaning if time allows — then a clear, plain-language plan for anything you need.'],
        bullets: ['Comprehensive exam & digital X-rays', 'Oral-cancer screening', 'A clear plan, explained simply'] },
      { heading: 'Am I a candidate for implants?', body: ['Wondering about implants or All-on-4? Most adults with missing or failing teeth are candidates — even if you’ve been told no elsewhere. We’ll do a quick evaluation and tell you honestly what’s possible.'] },
    ],
    cta: 'Book your first visit',
  },
  {
    slug: 'technology',
    nav: 'Advanced Technology',
    eyebrow: 'Advanced Technology',
    title: 'Modern tools, <em>gentler</em> care.',
    lede: 'The right technology means more accurate diagnoses, less guesswork, and far more comfortable visits. Here’s what we use every day.',
    description: 'Advanced dental technology in Tracy, CA — low-radiation digital X-rays, 3D cone-beam imaging, digital impressions, and same-day crowns for gentler care.',
    icon: 'scan',
    sections: [
      { heading: 'Digital & 3D imaging', body: ['Low-radiation digital X-rays and 3D cone-beam scans let us see exactly what’s happening — essential for precise implant planning and faster, more predictable treatment.'],
        bullets: ['Up to 90% less radiation', '3D implant planning', 'Instant, shareable images'] },
      { heading: 'Same-day & intraoral scanning', body: ['Digital impressions replace the goopy trays of the past, and same-day crown technology means many restorations are designed and placed in a single visit.'],
        bullets: ['No messy impressions', 'Same-day crowns', 'See your scan on screen'] },
      { heading: 'Comfort-first tools', body: ['From quieter handpieces to sedation options, every piece of technology we invest in has one goal: making your visit calmer and easier.'] },
    ],
    cta: 'See it in person',
  },
  {
    slug: 'tour',
    nav: 'Tour Our Office',
    eyebrow: 'Tour Our Office',
    title: 'A space that feels like a <em>deep breath</em>.',
    lede: 'We designed every room to feel calm and unhurried — more spa than clinic. Take a look around before you visit.',
    description: 'Tour our Tracy, CA dental office — calm, spa-like rooms with heated massage chairs, blankets, and headphones, designed for anxious patients and families.',
    icon: 'door-open',
    sections: [
      { heading: 'Designed for calm', body: ['Warm lighting, comfortable chairs, blankets, noise-cancelling headphones, and a team that never rushes. Anxious patients tell us it’s the first dental office they’ve actually relaxed in.'],
        bullets: ['Heated, massage chairs', 'Headphones and blankets', 'Calm, spa-like rooms'] },
      { heading: 'Family-friendly', body: ['Kids are genuinely welcome here, with a gentle approach that makes early visits easy and even fun — setting up a lifetime of healthy habits.'] },
    ],
    cta: 'Come see us',
  },
  {
    slug: 'careers',
    nav: 'Careers',
    eyebrow: 'Join Us',
    title: 'Build your career <em>with us</em>.',
    lede: 'We’re always looking for warm, talented people who care about patients the way we do. If that’s you, we’d love to talk.',
    description: 'Dental careers in Tracy, CA. We hire dentists, hygienists, assistants, and front-office team members — competitive pay, modern technology, and a kind team.',
    icon: 'users',
    sections: [
      { heading: 'Why join the team', body: ['A supportive, growth-minded culture, modern technology, and a patient-first philosophy you can feel good about. We invest in our people with training, mentorship, and real career paths.'],
        bullets: ['Competitive pay & benefits', 'Continuing-education support', 'A genuinely kind team'] },
      { heading: 'Open roles', body: ['We hire dentists, hygienists, assistants, and front-office team members across our locations. Even if you don’t see a posting, send us your resume — great people are always worth meeting.'] },
    ],
    cta: 'Send us your resume',
  },
  {
    slug: 'privacy',
    nav: 'Privacy Policy',
    eyebrow: 'Legal',
    title: 'Privacy <em>Policy</em>.',
    lede: 'How we collect, use, and protect the information you share with us through this website — explained in plain language.',
    description: 'How Valley View Dental in Tracy, CA collects, uses, and protects the information you share through our website. We never sell your personal information.',
    icon: 'lock',
    sections: [
      { heading: 'Information we collect', body: ['When you request an appointment or contact us through this website, we collect the details you choose to share — typically your name, phone number, email address, and a short message about what you need. Like most websites, we also collect basic technical information (such as browser type and pages visited) to understand how the site is used and keep it working well.'],
        bullets: ['Contact details you submit through our forms', 'Your message or appointment request', 'Basic, non-identifying site-usage information'] },
      { heading: 'How we use it', body: ['We use the information you submit for one purpose: to respond to you — answering your question, confirming your appointment request, or following up on your visit. We may also use site-usage data to improve this website. We do not sell, rent, or trade your personal information to anyone, and we only share it with service providers who help us run the practice (such as our scheduling system), under appropriate confidentiality protections or as required by law.'] },
      { heading: 'Your health information', body: ['Information about your care as a patient is protected health information under HIPAA and is handled separately from this website, in accordance with our Notice of Privacy Practices. This site is not intended for sharing detailed medical information — please call the office or speak with us in person for anything related to your treatment.'] },
      { heading: 'Keeping your information safe', body: ['We take reasonable administrative and technical steps to protect the information you send us, and we keep it only as long as we need it to serve you. No website can guarantee perfect security, so please avoid including sensitive health details in web forms.'] },
      { heading: 'Contact us', body: ['Questions about your privacy or your records? Call us at (209) 320-1641 or visit us at 3254 N Tracy Blvd, Tracy, CA 95376, and our team will help.'] },
    ],
    cta: 'Contact the office',
  },
  {
    slug: 'notice-of-privacy-practices',
    nav: 'Notice of Privacy Practices',
    eyebrow: 'Legal',
    title: 'Notice of Privacy <em>Practices</em>.',
    lede: 'This notice summarizes how your health information may be used and disclosed, and how you can get access to it. Effective January 2026.',
    description: 'HIPAA Notice of Privacy Practices for Valley View Dental in Tracy, CA — how health information is used for treatment, payment, and operations, and your rights.',
    icon: 'file-text',
    sections: [
      { heading: 'How we may use and disclose your health information', body: ['Federal law allows us to use and share your health information, without separate written permission, for three core purposes: treatment (for example, coordinating your care with a specialist or lab), payment (such as billing your dental insurance), and healthcare operations (like quality checks and staff training). We may also contact you with appointment reminders or information about treatment options. For most other uses — including most marketing — we’ll ask for your written authorization first, and you can revoke it at any time.'],
        bullets: ['Treatment — coordinating and providing your care', 'Payment — billing you and your insurance', 'Operations — running and improving the practice'] },
      { heading: 'Your rights', body: ['You have meaningful rights over your health information, and we’re happy to help you exercise any of them — just ask at the front desk or call the office.'],
        bullets: ['Get a copy of your dental and billing records', 'Ask us to correct records you believe are wrong or incomplete', 'Request limits on what we use or share', 'Ask us to contact you a specific way (for example, cell phone only)', 'Get a list of certain disclosures we have made', 'Receive a paper copy of the full notice at any time'] },
      { heading: 'Questions and complaints', body: ['If you believe your privacy rights have been violated, you can file a complaint with us by calling (209) 320-1641 or writing to us at 3254 N Tracy Blvd, Tracy, CA 95376. You may also file a complaint with the U.S. Department of Health and Human Services, Office for Civil Rights. We will never retaliate against you for filing a complaint.'] },
      { heading: 'About this notice', body: ['This page is a plain-language summary; the full Notice of Privacy Practices is available at the front desk and we’ll gladly give you a copy. This notice is effective as of January 2026. If we make important changes, we’ll update the notice and post the new version in the office and on this site.'] },
    ],
    cta: 'Contact the office',
  },
  {
    slug: 'terms',
    nav: 'Terms & Conditions',
    eyebrow: 'Legal',
    title: 'Terms & <em>Conditions</em>.',
    lede: 'The terms that govern your use of this website — written in plain language, because that’s how we do everything.',
    description: 'Website terms of use for Valley View Dental in Tracy, CA — what this site is for, how its content may be used, and how to reach us with questions.',
    icon: 'file-text',
    sections: [
      { heading: 'Use of this site', body: ['By using this website, you agree to these terms. The site exists to help you learn about our practice and request an appointment. Content here is for general information only and is not dental or medical advice, and it doesn’t replace an exam — always consult your dentist about your specific situation. Submitting a form or appointment request does not by itself create a dentist-patient relationship; that begins when we see you in the office.'] },
      { heading: 'If you have a dental emergency', body: ['Please don’t rely on this website for urgent problems. Call us at (209) 320-1641, and if you’re experiencing a medical emergency, call 911.'] },
      { heading: 'Our content', body: ['The text, design, and images on this site belong to the practice or are used with permission. You’re welcome to view and share links to the site, but please don’t copy or reuse the content for commercial purposes without asking us first.'] },
      { heading: 'Third-party links and accuracy', body: ['We sometimes link to other websites (like insurance carriers or financing partners) for your convenience — we don’t control those sites and aren’t responsible for their content. We work to keep information here accurate and current, but details such as hours, pricing examples, and accepted insurance plans can change; call the office to confirm anything important.'] },
      { heading: 'Changes to these terms', body: ['We may update these terms from time to time, and the latest version will always live on this page. Questions? Call (209) 320-1641 or stop by 3254 N Tracy Blvd, Tracy, CA 95376.'] },
    ],
    cta: 'Contact the office',
  },
  {
    slug: 'smile-gallery',
    nav: 'Smile Gallery',
    eyebrow: 'Smile Gallery',
    title: 'Smiles like <em>these</em> are what we do.',
    lede: 'Veneers, implants, Invisalign, full-mouth reconstructions — examples of the kinds of transformations we create every day as an experienced Invisalign provider and implant practice.',
    description: 'Smile gallery for Valley View Dental in Tracy, CA — representative results from veneers, implants, and Invisalign. See real before-and-after cases at your consult.',
    icon: 'images',
    sections: [
      { heading: 'Before & after', body: ['The photos below are representative of the results these treatments can achieve — at your consult, ask us to walk you through real before-and-after cases from our own patients. Results vary person to person, so book a visit and we’ll show you what’s realistic for you, with a digital preview of your own smile.'] },
    ],
    cta: 'Start your transformation',
  },
];

export const pageBySlug = (slug: string) => PAGES.find((p) => p.slug === slug);
