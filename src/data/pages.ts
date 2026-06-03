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
    icon: 'wallet',
    sections: [
      { heading: 'Insurance, handled for you', body: ['We accept most PPO dental plans and file your claims directly, so you get the most from your benefits without the paperwork headache. Not sure what you’re covered for? Bring your card and we’ll walk you through it before any treatment begins.'],
        bullets: ['Most PPO plans accepted', 'We file claims on your behalf', 'Clear estimate before we start'] },
      { heading: 'Flexible financing', body: ['Through trusted partners like CareCredit and in-house membership options, you can break treatment into low monthly payments — often with interest-free terms. We’ll find a plan that works for your situation.'],
        bullets: ['0%-interest options available', 'In-house membership plan for the uninsured', 'New-patient specials for first visits'] },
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
    lede: 'How we collect, use, and protect your information. This is placeholder copy — replace with your reviewed HIPAA / privacy policy before launch.',
    icon: 'lock',
    sections: [
      { heading: 'Your information', body: ['We collect only what we need to provide care and run the practice, and we never sell your personal information. Protected health information is handled in accordance with HIPAA.'] },
      { heading: 'Contact us', body: ['Questions about your privacy or your records? Call the office and our team will help.'] },
    ],
    cta: 'Contact the office',
  },
  {
    slug: 'terms',
    nav: 'Terms & Conditions',
    eyebrow: 'Legal',
    title: 'Terms & <em>Conditions</em>.',
    lede: 'The terms governing use of this website. Placeholder copy — replace with your reviewed terms before launch.',
    icon: 'file-text',
    sections: [
      { heading: 'Use of this site', body: ['Content on this site is for general information and is not a substitute for professional dental advice. Always consult your dentist about your specific situation.'] },
    ],
    cta: 'Book a consult',
  },
  {
    slug: 'smile-gallery',
    nav: 'Smile Gallery',
    eyebrow: 'Real Results',
    title: 'Real smiles, <em>real</em> transformations.',
    lede: 'Veneers, implants, Invisalign, full-mouth reconstructions — a look at the work we’re proudest of, from real patients in our care.',
    icon: 'images',
    sections: [
      { heading: 'Before & after', body: ['Every smile here belongs to a real patient who trusted us with their care. Results vary person to person — book a consult and we’ll show you what’s realistic for you, with a digital preview.'] },
    ],
    cta: 'Start your transformation',
  },
];

export const pageBySlug = (slug: string) => PAGES.find((p) => p.slug === slug);
