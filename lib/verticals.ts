export type VerticalId = 'interior' | 'realestate' | 'healthcare';

export type ChatMessage =
  | { role: 'bot' | 'user'; text: string; delay?: number }
  | { role: 'score'; score: number; status: 'HOT' | 'WARM' | 'COLD' | 'DISQUALIFIED'; action: string; delay?: number };

export type Vertical = {
  id: VerticalId;
  label: string;
  shortLabel: string;
  iconName: string; // lucide icon name
  hero: {
    eyebrow: string;
    headline: string;
    headlineHighlight: string; // lime-colored portion
    headlineStrike?: string; // strikethrough portion
    subheadline: string;
    hookStat: string;
    hookLabel: string;
    stats: { value: string; label: string }[];
  };
  pains: { title: string; description: string; iconName: string }[];
  metrics: { value: string; label: string }[];
  testimonials: { quote: string; name: string; role: string; result: string }[];
  comparison: {
    rows: { label: string; old: string; cfs: string }[];
  };
  playground: {
    scenario: string;
    leadName: string;
    qualified: ChatMessage[];
    disqualified: ChatMessage[];
  };
  faq: { q: string; a: string }[];
};

const sharedFAQs = (vertical: string) => [
  {
    q: 'How long does setup take?',
    a: '14 days from onboarding to live. We handle WhatsApp Business API approval, AI configuration, CRM integration, and team training.'
  },
  {
    q: 'What if it doesn\u2019t work?',
    a: 'Performance Penalty Guarantee: if you don\u2019t get qualified leads within 30 days of going live, your next month is 100% free. No questions asked.'
  }
];

export const VERTICALS: Record<VerticalId, Vertical> = {
  interior: {
    id: 'interior',
    label: 'Interior Design',
    shortLabel: 'Interior',
    iconName: 'Palette',
    hero: {
      eyebrow: 'AI-Powered Client Filter \u2014 Interior Design',
      headline: 'Stop Doing Free Consultations for',
      headlineHighlight: '\u20B91.5L Budgets',
      headlineStrike: '',
      subheadline:
        'Your AI assistant qualifies every lead on WhatsApp \u2014 budget, timeline, scope \u2014 before they ever reach your calendar. Only serious clients get through.',
      hookStat: '89',
      hookLabel: 'fewer wasted consultations',
      stats: [
        { value: '89%', label: 'Junk Lead Reduction' },
        { value: '3.4\u00D7', label: 'More Consultations' },
        { value: '14D', label: 'Setup Timeline' }
      ]
    },
    pains: [
      {
        title: 'The \u20B91.5 Lakh Conversation',
        description:
          'You drive 45 minutes to a site visit. Spend an hour discussing their vision. Then they say "\u20B91.5 lakhs for a full 3BHK." You knew in 2 minutes. But you stayed for 60.',
        iconName: 'Wallet'
      },
      {
        title: 'The Ghost Pipeline',
        description:
          'You send 10 proposals a month. 3 respond. 1 converts. The other 7? Left on read. That\u2019s 15+ hours of proposal writing \u2014 gone.',
        iconName: 'Ghost'
      },
      {
        title: 'The "Just Exploring" Trap',
        description:
          'They found you on Instagram. They love your work. They book a consultation. Then: "We\u2019re just exploring options right now." Another hour you\u2019ll never get back.',
        iconName: 'Repeat'
      }
    ],
    metrics: [
      { value: '89%', label: 'fewer wasted consultations' },
      { value: '3.4\u00D7', label: 'more qualified leads to your team' },
      { value: '72hr', label: 'to first qualified lead after setup' }
    ],
    testimonials: [
      {
        quote:
          'I stopped doing consultations for clients who can\u2019t afford me. Not because I got better at qualifying \u2014 the system does it for me.',
        name: 'Design Studio Owner',
        role: 'Interior Studio, Bangalore',
        result: '89% reduction in unqualified consultations'
      },
      {
        quote:
          'We used to spend 6 hours a week figuring out which leads were real. Now Priya handles it in seconds. We only talk to people ready to sign.',
        name: 'Creative Director',
        role: 'Boutique Firm, Mumbai',
        result: '23 hours saved per month'
      },
      {
        quote:
          'The first week, Priya filtered out 14 leads with budgets under \u20B93 lakhs. We would have visited every single one before.',
        name: 'Studio Founder',
        role: 'Residential Studio, Delhi',
        result: '3.4\u00D7 increase in qualified consultations'
      }
    ],
    comparison: {
      rows: [
        { label: 'Lead response time', old: '4\u20136 hours (manual)', cfs: 'Instant 24/7' },
        { label: 'Budget pre-qualification', old: 'On site visit, after 1hr', cfs: 'In 60 seconds on WhatsApp' },
        { label: 'Consultations per week', old: '8\u201312 (most unqualified)', cfs: '3\u20135 (all serious)' },
        { label: 'Calendar booking', old: 'Phone tag, back-and-forth', cfs: 'Auto-booked with brief' },
        { label: 'Disqualified leads', old: 'Ghosted / awkward', cfs: 'Politely redirected' },
        { label: 'Cost per qualified lead', old: '\u20B92,500\u201310,000', cfs: '\u20B9300\u2013800' }
      ]
    },
    playground: {
      scenario: 'New lead just messaged your studio on Instagram about a villa redesign.',
      leadName: 'New Lead \u2014 Instagram',
      qualified: [
        {
          role: 'user',
          text: 'Hi! I saw your portfolio. We have a 4BHK villa in Whitefield and want the entire ground floor redesigned. Can we discuss?',
          delay: 600
        },
        {
          role: 'bot',
          text: 'Hi! I\u2019m Priya from the studio \u2014 lovely to hear from you \U0001F44B Quick question to make sure we\u2019re a fit: what\u2019s the approximate budget range you\u2019re working with for the ground floor?',
          delay: 1400
        },
        { role: 'user', text: 'Around \u20B925\u201330 lakhs, end-to-end including furniture.', delay: 1500 },
        {
          role: 'bot',
          text: 'Perfect \u2014 that\u2019s well within our scope. And what\u2019s your timeline? Are you looking to start within the next 30\u201360 days?',
          delay: 1300
        },
        { role: 'user', text: 'Yes, ideally we want to begin by next month. Possession is already done.', delay: 1400 },
        {
          role: 'bot',
          text: 'Brilliant. I\u2019ll book you a free 45-min studio consultation with our principal designer. Thursday 3:30 PM works?',
          delay: 1300
        },
        { role: 'user', text: 'Yes that works.', delay: 1100 },
        {
          role: 'score',
          score: 91,
          status: 'HOT',
          action: 'Auto-booked \u2014 Thu 3:30 PM. Brief sent to your team.',
          delay: 1200
        }
      ],
      disqualified: [
        {
          role: 'user',
          text: 'Hi, I want my 2BHK redone. What\u2019s the cheapest you can do?',
          delay: 600
        },
        {
          role: 'bot',
          text: 'Happy to help! Could you share your approximate budget so I can guide you correctly?',
          delay: 1300
        },
        { role: 'user', text: '\u20B91.5 lakhs total, including furniture.', delay: 1300 },
        {
          role: 'bot',
          text: 'Thank you for being upfront. Our minimum project value is \u20B98 lakhs, so we wouldn\u2019t be the right fit for this one. I can recommend a couple of trusted budget partners who do excellent work in this range \u2014 want me to share?',
          delay: 1500
        },
        {
          role: 'score',
          score: 14,
          status: 'DISQUALIFIED',
          action: 'Politely redirected. Your time spent: 0 minutes.',
          delay: 1200
        }
      ]
    },
    faq: [
      {
        q: 'How does Priya know what questions to ask?',
        a: 'We configure Priya specifically for your studio \u2014 your services, minimum budget, service area, timeline requirements. She asks the exact questions you would, but faster and 24/7.'
      },
      {
        q: 'Will clients know they\u2019re talking to AI?',
        a: 'Priya is designed to feel human and warm. Most leads don\u2019t realize it\u2019s AI until they\u2019re told \u2014 by then, they\u2019ve already been qualified and booked.'
      },
      {
        q: 'What if a qualified lead prefers to call instead of WhatsApp?',
        a: 'Priya routes phone-preference leads directly to your number with a pre-call brief. You pick up already knowing budget, scope, and timeline.'
      },
      {
        q: 'What happens to disqualified leads?',
        a: 'They receive a polite, on-brand response with helpful alternatives. Your reputation stays intact. No ghosting, no awkwardness.'
      },
      ...sharedFAQs('interior')
    ]
  },
  realestate: {
    id: 'realestate',
    label: 'Real Estate',
    shortLabel: 'Real Estate',
    iconName: 'Building2',
    hero: {
      eyebrow: 'AI-Powered Client Filter \u2014 Real Estate',
      headline: 'Your Phone Rings 20\u00D7 a Day. Only',
      headlineHighlight: '3 Are Real Buyers',
      subheadline:
        'AI qualifies every property enquiry automatically \u2014 budget, location, pre-approval, timeline. Serious buyers get booked. Tyre-kickers get filtered.',
      hookStat: '3',
      hookLabel: 'more deals closed per month',
      stats: [
        { value: '3\u00D7', label: 'More Deals Closed' },
        { value: '70%', label: 'Fewer No-Shows' },
        { value: '15hr', label: 'Saved Per Week' }
      ]
    },
    pains: [
      {
        title: 'The Midnight Browser',
        description:
          'They enquired at 2 AM from a property listing. No budget. No timeline. "Just checking options." But their number is in your CRM, and you\u2019ll waste 20 minutes calling tomorrow.',
        iconName: 'Moon'
      },
      {
        title: 'The Site Visit That Wasn\u2019t',
        description:
          'You blocked 2 hours. Drove across the city. They didn\u2019t show. No call, no text. This happens 3\u20134 times a month. That\u2019s a full work day per month \u2014 vanished.',
        iconName: 'Car'
      },
      {
        title: '\u20B930L Budget for a \u20B91.2Cr Property',
        description:
          'They loved the 3BHK. Perfect location. Then: "Our budget is \u20B930 lakhs." The property is \u20B91.2 crore. You spent an hour showing something they could never buy.',
        iconName: 'TrendingDown'
      }
    ],
    metrics: [
      { value: '3\u00D7', label: 'more deals closed per month' },
      { value: '70%', label: 'reduction in no-show site visits' },
      { value: '15hr', label: 'saved per week on unqualified calls' }
    ],
    testimonials: [
      {
        quote:
          'Priya handles the first conversation. I only talk to buyers who have budget and timeline. My closing rate tripled.',
        name: 'Senior Real Estate Consultant',
        role: 'Bangalore South Properties',
        result: '3\u00D7 increase in monthly closings'
      },
      {
        quote:
          'No-show rate for site visits dropped from 40% to under 10%. Every person who shows up now is a qualified buyer.',
        name: 'Real Estate Agency Owner',
        role: 'Premium Properties, Hyderabad',
        result: '70% fewer no-show site visits'
      },
      {
        quote:
          'Priya asked budget, location, and pre-approval status before I even knew the lead existed. I walked into every meeting fully prepared.',
        name: 'Independent Broker',
        role: 'Residential Sales, Pune',
        result: '15 hours saved per week'
      }
    ],
    comparison: {
      rows: [
        { label: 'Enquiry response time', old: '20+ minutes (often missed)', cfs: 'Instant on WhatsApp' },
        { label: 'Budget verification', old: 'On site visit', cfs: 'Pre-qualified on chat' },
        { label: 'Pre-approval check', old: 'Never asked', cfs: 'Asked upfront' },
        { label: 'Site visit no-shows', old: '30\u201340%', cfs: 'Under 10%' },
        { label: 'Multi-channel intake', old: 'Manual sorting', cfs: '99acres + Magic + Insta + Web \u2014 unified' },
        { label: 'Lead routing', old: 'WhatsApp groups, missed', cfs: 'Auto-assigned to right agent' }
      ]
    },
    playground: {
      scenario: 'New enquiry from 99acres about a 3BHK apartment.',
      leadName: 'New Lead \u2014 99acres',
      qualified: [
        {
          role: 'user',
          text: 'Hi, interested in the 3BHK in Sarjapur Road you listed. Is it still available? What\u2019s the price?',
          delay: 600
        },
        {
          role: 'bot',
          text: 'Hi! I\u2019m Priya \u2014 yes, the unit is available. Quick check: what\u2019s your budget range, and have you been pre-approved for a home loan?',
          delay: 1400
        },
        { role: 'user', text: '\u20B91.4\u20131.6 Cr range. Yes, HDFC pre-approved up to 1.5Cr.', delay: 1500 },
        {
          role: 'bot',
          text: 'Perfect fit \u2014 the unit is at \u20B91.45 Cr. When would you like to do a site visit? We have slots Sat 11 AM and Sun 4 PM.',
          delay: 1300
        },
        { role: 'user', text: 'Saturday 11 works.', delay: 1100 },
        {
          role: 'score',
          score: 88,
          status: 'HOT',
          action: 'Auto-booked \u2014 Sat 11 AM. Loan-pre-approved buyer brief sent.',
          delay: 1200
        }
      ],
      disqualified: [
        { role: 'user', text: 'Hi, what\u2019s the price of the 3BHK?', delay: 600 },
        { role: 'bot', text: 'Hi! It\u2019s priced at \u20B91.45 Cr. What\u2019s your budget range?', delay: 1300 },
        { role: 'user', text: 'Around \u20B935 lakhs.', delay: 1300 },
        {
          role: 'bot',
          text: 'Got it. The unit is well above that range, but I have 2BHKs at Electronic City within \u20B940\u201350L \u2014 want details?',
          delay: 1500
        },
        {
          role: 'score',
          score: 18,
          status: 'DISQUALIFIED',
          action: 'Politely redirected. Saved you a 2-hour site visit.',
          delay: 1200
        }
      ]
    },
    faq: [
      {
        q: 'Can Priya handle multiple property enquiries at once?',
        a: 'Yes. Priya handles unlimited simultaneous conversations. Peak hours, weekends, festivals \u2014 she never misses a lead and never keeps anyone waiting.'
      },
      {
        q: 'How does it integrate with my listings?',
        a: 'We connect Priya to all your sources \u2014 99acres, MagicBricks, Housing.com, your website, Instagram, Google Ads. Every enquiry gets qualified automatically.'
      },
      {
        q: 'What about leads who want to negotiate price?',
        a: 'Priya qualifies based on budget range. She identifies serious buyers in the ballpark and routes them to you for negotiation \u2014 fully briefed.'
      },
      {
        q: 'Does it work for rental properties too?',
        a: 'Yes. We configure separate flows for sales and rentals \u2014 different questions, different scoring, different routing.'
      },
      ...sharedFAQs('realestate')
    ]
  },
  healthcare: {
    id: 'healthcare',
    label: 'Healthcare',
    shortLabel: 'Healthcare',
    iconName: 'HeartPulse',
    hero: {
      eyebrow: 'AI-Powered Client Filter \u2014 Healthcare',
      headline: 'Your Front Desk Is Not a',
      headlineHighlight: 'Triage System',
      subheadline:
        'AI pre-qualifies every patient enquiry on WhatsApp \u2014 symptoms, insurance, urgency, preferred timing. Your staff focuses on care, not call screening.',
      hookStat: '60',
      hookLabel: 'reduction in no-shows',
      stats: [
        { value: '60%', label: 'Fewer No-Shows' },
        { value: '4\u00D7', label: 'More OPD Visits' },
        { value: '3hr', label: 'Saved Per Day' }
      ]
    },
    pains: [
      {
        title: 'The 4-Hour Phone Marathon',
        description:
          'Your receptionist spends 4 hours a day on the phone. Half are price enquiries. A quarter are no-shows waiting to happen. By the time a real patient gets through, your team is exhausted.',
        iconName: 'Phone'
      },
      {
        title: 'The No-Show Epidemic',
        description:
          '30\u201340% of booked appointments don\u2019t show up. That\u2019s 3 hours of doctor time wasted per day. Revenue lost. Other patients who needed that slot \u2014 turned away.',
        iconName: 'Ban'
      },
      {
        title: 'The Wrong-Department Shuffle',
        description:
          'Patient calls for dermatology. Front desk transfers to ortho by mistake. Patient hangs up. Calls a competitor. You lost a patient because of a 10-second routing error.',
        iconName: 'Shuffle'
      }
    ],
    metrics: [
      { value: '60%', label: 'reduction in no-shows' },
      { value: '4\u00D7', label: 'increase in OPD visits' },
      { value: '3hr', label: 'saved per day on front desk calls' }
    ],
    testimonials: [
      {
        quote:
          'No-show rate dropped from 35% to under 15% in the first month. The AI confirms, reminds, reschedules automatically. My staff finally has time for patients.',
        name: 'Dr. Rajesh',
        role: 'Multi-Specialty Clinic, Bangalore',
        result: '60% reduction in no-shows'
      },
      {
        quote:
          'Patients love that they can describe symptoms, check insurance, and book the right specialist \u2014 all on WhatsApp before they even visit.',
        name: 'Shalini, Clinic Manager',
        role: 'Dental & ENT Clinic, Chennai',
        result: '4\u00D7 increase in OPD visits'
      },
      {
        quote:
          'We used to lose 5\u20136 patients a day because the phone was always busy. Now Priya handles 80% of enquiries instantly.',
        name: 'Priya K., Operations Head',
        role: 'Physiotherapy Center, Mumbai',
        result: '3 hours saved per day'
      }
    ],
    comparison: {
      rows: [
        { label: 'Front-desk call volume', old: '4\u20135 hrs/day', cfs: '< 1 hr/day' },
        { label: 'Department routing', old: 'Manual, error-prone', cfs: 'AI symptom-based routing' },
        { label: 'Insurance verification', old: 'On arrival \u2014 awkward', cfs: 'Pre-checked on chat' },
        { label: 'Appointment reminders', old: 'Manual SMS or none', cfs: '24hr + 2hr WhatsApp auto-reminders' },
        { label: 'No-show rate', old: '30\u201340%', cfs: 'Under 15%' },
        { label: 'After-hours enquiries', old: 'Lost to voicemail', cfs: 'Captured & qualified 24/7' }
      ]
    },
    playground: {
      scenario: 'New patient just messaged your clinic WhatsApp about persistent knee pain.',
      leadName: 'New Patient \u2014 WhatsApp',
      qualified: [
        {
          role: 'user',
          text: 'Hi, I\u2019ve had persistent knee pain for 2 weeks. Worse when I climb stairs. Do you have an ortho specialist? Consultation cost?',
          delay: 600
        },
        {
          role: 'bot',
          text: 'Hi! I\u2019m Priya from the clinic. Sorry to hear that. Yes, Dr. Mehta, our ortho specialist, is available. Quick question: do you have insurance, and is this getting worse or stable?',
          delay: 1400
        },
        { role: 'user', text: 'Star Health insurance. Getting worse, especially evenings.', delay: 1500 },
        {
          role: 'bot',
          text: 'Star Health is on our panel \u2014 fully cashless. Given the worsening pattern, I\u2019d recommend a same-week slot. Tomorrow 11 AM or Thu 4 PM with Dr. Mehta?',
          delay: 1400
        },
        { role: 'user', text: 'Tomorrow 11 AM works.', delay: 1100 },
        {
          role: 'score',
          score: 84,
          status: 'HOT',
          action: 'Auto-booked \u2014 Tomorrow 11 AM, Dr. Mehta. Insurance pre-verified.',
          delay: 1200
        }
      ],
      disqualified: [
        { role: 'user', text: 'Hi, do you do free check-ups?', delay: 600 },
        {
          role: 'bot',
          text: 'Hi! We don\u2019t offer free consults, but our OPD starts at \u20B9500. What concern can I help you with?',
          delay: 1300
        },
        {
          role: 'user',
          text: 'Just wanted to check overall health, no specific issue. Looking for the cheapest option in the area.',
          delay: 1400
        },
        {
          role: 'bot',
          text: 'For general health screenings on a tight budget, government primary health centres offer free check-ups. Want me to share the nearest one?',
          delay: 1500
        },
        {
          role: 'score',
          score: 22,
          status: 'DISQUALIFIED',
          action: 'Politely redirected. Slot saved for paying patient.',
          delay: 1200
        }
      ]
    },
    faq: [
      {
        q: 'Is it safe to handle patient data on WhatsApp?',
        a: 'We use WhatsApp Business API with end-to-end encryption. No patient data on personal devices. All processing complies with Indian healthcare data guidelines (DPDP Act ready).'
      },
      {
        q: 'Can it handle emergency triage?',
        a: 'Yes. Priya is configured to detect emergency keywords. Critical cases are flagged immediately and routed to your emergency contact \u2014 no delay.'
      },
      {
        q: 'How does insurance verification work?',
        a: 'Priya asks which insurance the patient has and checks against your accepted list. If covered, she confirms and books cashless. If not, she transparently shares costs.'
      },
      {
        q: 'What about follow-up appointments?',
        a: 'Priya handles automated follow-up scheduling, reminders (24hr and 2hr before), and rescheduling \u2014 all on WhatsApp.'
      },
      ...sharedFAQs('healthcare')
    ]
  }
};

export const VERTICAL_LIST: Vertical[] = [VERTICALS.interior, VERTICALS.realestate, VERTICALS.healthcare];

export const isValidVertical = (v: string | null | undefined): v is VerticalId =>
  v === 'interior' || v === 'realestate' || v === 'healthcare';
