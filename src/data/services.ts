/* ════════════════════════════════════════════════════════════════
   GROUP-LEVEL SERVICE CATALOG  (shared across all offices)
   ────────────────────────────────────────────────────────────────
   Clinical copy is the same for every location, so it lives here —
   NOT in each office JSON. Office-specific values (phone, city, book
   link) are interpolated at render time. The information architecture
   (categories + service list) mirrors a full multi-location dental
   group: preventive, restorative, cosmetic, orthodontics, oral
   surgery, implants, and facial-aesthetics ("spa") services.
   ════════════════════════════════════════════════════════════════ */

export interface Service {
  slug: string;
  name: string;
  category: string;
  icon: string;        // Lucide name
  blurb: string;       // one line, used in grids
  intro: string;       // detail-page lede
  points: string[];    // detail-page "good to know"
}

export interface ServiceCategory {
  key: string;
  title: string;
  blurb: string;
}

export const CATEGORIES: ServiceCategory[] = [
  { key: 'preventive',  title: 'Preventive & Family', blurb: 'Routine care that keeps small problems small — for every age.' },
  { key: 'restorative', title: 'Restorative',         blurb: 'Repair damage and bring teeth back to full, comfortable function.' },
  { key: 'cosmetic',    title: 'Cosmetic',            blurb: 'Natural-looking ways to brighten, reshape, and perfect your smile.' },
  { key: 'ortho',       title: 'Orthodontics',        blurb: 'Straighter teeth with clear aligners or braces — planned around your life.' },
  { key: 'surgery',     title: 'Oral Surgery',        blurb: 'Gentle, sedation-friendly extractions and grafting, in-house.' },
  { key: 'implants',    title: 'Dental Implants',     blurb: 'Permanent tooth replacement, from a single tooth to a full arch.' },
  { key: 'spa',         title: 'Facial Aesthetics',   blurb: 'The "spa" in dental spa — refresh your whole smile zone.' },
  { key: 'comfort',     title: 'Comfort & Sedation',  blurb: 'Care designed around anxiety, from light calming to full sedation.' },
];

export const SERVICES: Service[] = [
  // ── Preventive & Family ──
  { slug: 'exams-cleanings', name: 'Exams & Cleanings', category: 'preventive', icon: 'smile',
    blurb: 'Gentle checkups and hygiene for every age, from first tooth onward.',
    intro: 'A thorough, unhurried checkup and professional cleaning is the foundation of a healthy mouth — and the easiest way to avoid bigger treatment later.',
    points: ['Digital X-rays with low radiation', 'Oral-cancer screening at every exam', 'Kid-friendly visits and education'] },
  { slug: 'fluoride-treatment', name: 'Fluoride Treatment', category: 'preventive', icon: 'shield-check',
    blurb: 'A quick, protective coating that strengthens enamel against decay.',
    intro: 'A fast, painless fluoride application remineralizes enamel and helps prevent cavities — especially valuable for kids and higher-risk patients.',
    points: ['Takes only a few minutes', 'Great for children and seniors', 'Pairs with your routine cleaning'] },
  { slug: 'dental-sealants', name: 'Dental Sealants', category: 'preventive', icon: 'shield',
    blurb: 'Thin protective seals on back teeth to keep cavities out of grooves.',
    intro: 'Sealants are a thin, protective resin painted into the grooves of back teeth, where decay most often starts in children and teens.',
    points: ['Painless, no drilling', 'Ideal as molars come in', 'Protection that lasts for years'] },
  { slug: 'gum-disease-treatment', name: 'Gum Disease Treatment', category: 'preventive', icon: 'activity',
    blurb: 'Deep cleaning and care that stops gum disease before it costs you teeth.',
    intro: 'Bleeding or receding gums are the early signs of periodontal disease — the leading cause of tooth loss. We treat it gently and track it over time.',
    points: ['Scaling and root planing', 'At-home care coaching', 'Linked to heart and overall health'] },
  { slug: 'emergency-dentistry', name: 'Emergency Dentistry', category: 'preventive', icon: 'siren',
    blurb: 'Same-day relief for pain, breaks, and knocked-out teeth.',
    intro: "Dental pain doesn't wait — and neither do we. Call and we'll get you seen the same day to relieve pain and stabilize the problem.",
    points: ['Same-day appointments', 'Toothache, breaks, swelling, trauma', 'Clear next-step plan and pricing'] },

  // ── Restorative ──
  { slug: 'dental-fillings', name: 'Dental Fillings', category: 'restorative', icon: 'circle-dot',
    blurb: 'Tooth-colored fillings that blend in and last.',
    intro: 'Modern composite fillings repair decay and bond to the tooth — strong, mercury-free, and matched to your natural shade.',
    points: ['Mercury-free, tooth-colored', 'Often done in one visit', 'Conservative, comfortable prep'] },
  { slug: 'dental-crowns', name: 'Dental Crowns', category: 'restorative', icon: 'crown',
    blurb: 'Custom caps that rebuild and protect a damaged tooth.',
    intro: 'A crown restores a cracked, worn, or heavily-filled tooth to full strength and a natural look — often with same-day options.',
    points: ['Same-day crowns available', 'Natural, color-matched porcelain', 'Protects the tooth long-term'] },
  { slug: 'dental-bridge', name: 'Dental Bridges', category: 'restorative', icon: 'spline',
    blurb: 'A fixed way to replace one or more missing teeth.',
    intro: 'A bridge fills the gap of a missing tooth using the neighboring teeth — restoring your bite and smile without surgery.',
    points: ['Fixed, non-removable', 'Restores chewing and speech', 'Implant-supported options too'] },
  { slug: 'root-canal-therapy', name: 'Root Canal Therapy', category: 'restorative', icon: 'heart-pulse',
    blurb: 'Save an infected tooth — comfortably, not painfully.',
    intro: 'A root canal relieves the pain of an infected tooth and saves it, with modern techniques that feel much like a routine filling.',
    points: ['Relieves severe tooth pain', 'Saves your natural tooth', 'Sedation options for comfort'] },

  // ── Cosmetic ──
  { slug: 'teeth-whitening', name: 'Teeth Whitening', category: 'cosmetic', icon: 'sparkles',
    blurb: 'Professional whitening for a brighter, natural smile.',
    intro: 'Professional whitening lifts years of stains safely and far more effectively than over-the-counter kits — in-office or custom take-home trays.',
    points: ['In-office and take-home', 'Custom-fit trays', 'Dramatic, even results'] },
  { slug: 'dental-veneers', name: 'Dental Veneers', category: 'cosmetic', icon: 'gem',
    blurb: 'Thin porcelain shells that perfect shape, shade, and symmetry.',
    intro: 'Veneers are thin, custom porcelain facings that transform chips, gaps, and discoloration into a bright, even smile.',
    points: ['Minimal tooth reduction', 'Stain-resistant porcelain', 'Designed with you, preview-first'] },
  { slug: 'dental-bonding', name: 'Dental Bonding', category: 'cosmetic', icon: 'paintbrush',
    blurb: 'A fast, affordable fix for chips, gaps, and small flaws.',
    intro: 'Bonding sculpts tooth-colored resin onto the tooth to repair chips and close small gaps — usually in a single, no-drill visit.',
    points: ['Often one visit, no anesthesia', 'Budget-friendly', 'Natural, color-matched finish'] },
  { slug: 'smile-makeover', name: 'Smile Makeover', category: 'cosmetic', icon: 'wand-sparkles',
    blurb: 'A personalized plan combining treatments for your ideal smile.',
    intro: 'A smile makeover blends whitening, veneers, bonding, and alignment into one cohesive plan — designed around your face and goals.',
    points: ['Digital smile preview', 'Combines the right treatments', 'See the plan before you commit'] },

  // ── Orthodontics ──
  { slug: 'invisalign', name: 'Invisalign® Clear Aligners', category: 'ortho', icon: 'align-center-vertical',
    blurb: 'Discreet, removable straightening from an experienced Invisalign team.',
    intro: "Invisalign straightens teeth with a series of clear, removable aligners — no metal, and you'll see your planned result before you start.",
    points: ['Hundreds of aligner cases planned in-house', 'Removable for eating and brushing', 'See your outcome up front'] },
  { slug: 'clearcorrect-aligners', name: 'ClearCorrect Aligners', category: 'ortho', icon: 'layers-2',
    blurb: 'Another clear-aligner option to fit your goals and budget.',
    intro: 'ClearCorrect offers a clear-aligner path to straighter teeth — a great alternative we plan and monitor entirely in-house.',
    points: ['Clear, low-profile aligners', 'In-house planning and monitoring', 'Flexible financing'] },
  { slug: 'metal-braces', name: 'Metal Braces', category: 'ortho', icon: 'brackets',
    blurb: 'Reliable, precise correction for more complex cases.',
    intro: 'For more complex movements, traditional braces remain the most precise, predictable option — comfortable and efficient with modern brackets.',
    points: ['Best for complex cases', 'Predictable, precise results', 'Kids, teens, and adults'] },

  // ── Oral Surgery ──
  { slug: 'tooth-extractions', name: 'Tooth Extractions', category: 'surgery', icon: 'scissors',
    blurb: 'Gentle removal when a tooth can’t be saved — with easy aftercare.',
    intro: "When a tooth can't be saved, a careful extraction relieves pain and protects the rest of your mouth — with sedation options and clear aftercare.",
    points: ['Sedation-friendly', 'Clear recovery instructions', 'Replacement options discussed'] },
  { slug: 'wisdom-teeth', name: 'Wisdom Teeth Removal', category: 'surgery', icon: 'stethoscope',
    blurb: 'Comfortable removal of impacted or crowding wisdom teeth.',
    intro: 'Removing problem wisdom teeth early prevents pain, infection, and crowding — done gently here, with sedation and a smooth recovery plan.',
    points: ['Sedation available', 'Prevents crowding and infection', 'Calm, guided recovery'] },
  { slug: 'bone-grafting', name: 'Bone Grafting', category: 'surgery', icon: 'layers',
    blurb: 'Rebuild jaw bone to support implants and long-term health.',
    intro: 'Bone grafting rebuilds jaw structure lost to missing teeth or disease — often the key step that makes a strong, lasting implant possible.',
    points: ['Prepares the site for implants', 'Preserves facial structure', 'Planned in-house with your implant'] },

  // ── Dental Implants ──
  { slug: 'dental-implants', name: 'Dental Implants', category: 'implants', icon: 'bone',
    blurb: 'Permanent, natural-feeling replacement for a missing tooth.',
    intro: 'A dental implant replaces the whole tooth — root and crown — for a permanent result that looks, feels, and functions like your own.',
    points: ['Planned start-to-finish in-house', 'Looks and feels natural', 'Protects neighboring teeth'] },
  { slug: 'all-on-4', name: 'All-on-4® Full-Arch', category: 'implants', icon: 'grip',
    blurb: 'A full set of fixed teeth on just four implants — often in a day.',
    intro: 'All-on-4 anchors a full arch of fixed teeth on just four implants — a life-changing, often single-day solution to failing or missing teeth.',
    points: ['Often teeth in a single day', 'Fixed, never removable', 'A confident, permanent smile'] },
  { slug: 'full-mouth-implants', name: 'Full-Mouth Implants', category: 'implants', icon: 'layout-grid',
    blurb: 'Comprehensive reconstruction for the whole mouth.',
    intro: 'Full-mouth implant reconstruction rebuilds an entire smile with a customized plan — restoring function, comfort, and confidence.',
    points: ['Tailored full-mouth plan', 'Restores full chewing power', 'Financing and sedation options'] },

  // ── Facial Aesthetics (the "spa") ──
  { slug: 'neurotoxin', name: 'Neurotoxin Treatments', category: 'spa', icon: 'syringe',
    blurb: 'Smooth lines and ease jaw tension in the same trusted hands.',
    intro: 'Administered by your dental team, neurotoxin treatments soften facial lines and can relieve clenching and TMJ tension around the smile zone.',
    points: ['Performed by clinicians', 'Cosmetic and TMJ relief', 'Quick, in-office visits'] },
  { slug: 'opus-plasma', name: 'Opus Plasma® Resurfacing', category: 'spa', icon: 'wand-2',
    blurb: 'Advanced skin resurfacing to refresh your whole smile zone.',
    intro: 'Opus Plasma is an advanced resurfacing treatment that refreshes skin tone and texture — the finishing touch on a true dental-spa experience.',
    points: ['Refreshes tone and texture', 'Minimal downtime', 'Complements your smile work'] },

  // ── Comfort & Sedation ──
  { slug: 'sedation-dentistry', name: 'Sedation Dentistry', category: 'comfort', icon: 'moon',
    blurb: 'From light calming to full sedation — care built around anxiety.',
    intro: 'If the dentist makes you anxious, sedation lets you relax through treatment — from light nitrous calming to deeper IV sedation, chosen for you.',
    points: ['Nitrous, oral, and IV options', 'Designed for anxious patients', 'Safe, monitored comfort'] },
];

export const servicesByCategory = (key: string) => SERVICES.filter((s) => s.category === key);
export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
