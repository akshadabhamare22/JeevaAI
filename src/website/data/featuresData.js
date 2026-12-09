import { Bot, BookOpen, PhoneIncoming, PhoneOutgoing, AudioLines, Hash, CreditCard, Users, ShieldCheck, ScrollText, KeyRound, Building2, History } from 'lucide-react';

export const heroStats = [
    { to: 2.5, decimals: 1, suffix: 'M+', label: 'Calls handled daily' },
    { to: 99.9, decimals: 1, suffix: '%', label: 'Uptime SLA' },
    { to: 100, decimals: 0, suffix: '+', label: 'Languages supported' },
];

export const demoLines = [
    { who: 'a', text: 'Namaste! JeevaAI clinic, how can I help you today?' },
    { who: 'u', text: 'Mujhe Thursday ko appointment chahiye, evening mein.' },
    { who: 'a', text: 'Sure. I have 4:30 PM open on Thursday. Shall I book it?' },
    { who: 'u', text: 'Haan, please. Mera insurance bhi chalega?' },
    { who: 'a', text: 'Yes, your insurance is on file. You’re booked for Thursday, 4:30 PM, and a text confirmation is on its way.' },
];
export const extractedFields = [
    ['Intent', 'Book appointment'],
    ['Preferred slot', 'Thu, 4:30 PM'],
    ['Insurance on file', 'Yes'],
    ['Sentiment', 'Positive'],
    ['Call duration', '1m 42s'],
    ['Synced to', 'GoHighLevel'],
];

export const dashboard = {
    kpis: [
        ['Calls today', '2,481'],
        ['Avg. duration', '1m 48s'],
        ['Positive sentiment', '87%']
    ],
    nav: ['Dashboard', 'Agents', 'Calls', 'Campaigns', 'Phone numbers', 'Billing'],
    rows: [
        ['Priya S. · Inbound', 'Positive', '2m 04s', 'pp'],
        ['Campaign: Renewals · Outbound', 'Positive', '1m 31s', 'pp'],
        ['Website widget · Web', 'Neutral', '0m 52s', 'nn']
    ],
};

export const features = [
    { icon: Bot, title: 'Agent builder', span: 's4', bars: true, text: 'Pick the model, the voice, accent and language. Tune speech speed and interruption sensitivity, add background sound like an office or a café, and test the agent with a web call before it goes live.' },
    { icon: BookOpen, title: 'Knowledge base', span: 's2', text: 'Add websites, text and documents as sources so agents answer from your facts, not guesses.' },
    { icon: PhoneIncoming, title: 'Inbound routes', span: 's2', text: 'Attach numbers to agents and manage each route: view, edit or retire it in a click.' },
    { icon: PhoneOutgoing, title: 'Outbound campaigns', span: 's2', text: 'Import contacts, create a campaign, add contacts as you go and track results per campaign.' },
    { icon: AudioLines, title: 'Call intelligence', span: 's2', text: 'Every call keeps its recording, full transcript, summary, duration and sentiment.' },
    { icon: Hash, title: 'Phone numbers', span: 's3', tags: ['Twilio', 'Telnyx'], text: 'Provision and manage numbers through Twilio or Telnyx without leaving the dashboard.' },
    { icon: CreditCard, title: 'Credits & billing', span: 's3', text: 'Know your balance and see usage over time. Superadmins can adjust credits and review every transaction.' },
];

export const builderTabs = [{
        id: 'speech',
        label: 'Speech',
        title: 'Sound human, not scripted.',
        text: 'Choose from accents across India, the US, the UK and Australia, preview voices in Hindi, Hinglish, Marathi and English, and set how easily callers can interrupt.',
        sliders: [
            ['Speech speed', '1.1×', 55],
            ['Interruption sensitivity', '0.7', 70],
            ['Temperature', '0.4', 40]
        ]
    },
    {
        id: 'actions',
        label: 'Actions',
        title: 'Let the agent do things.',
        text: 'Give agents functions to act on a call. Hand off to a human, navigate a phone menu, or call your own API.',
        chips: ['End call', 'Transfer call', 'IVR / press digit', 'Custom webhook', 'Cal.com calendar', 'GoHighLevel calendar']
    },
    {
        id: 'safety',
        label: 'Safety nets',
        title: 'Calls that never go wrong silently.',
        text: 'Detect voicemail, end calls after long silence, cap call duration and ring time, and send callers to a backup number if something fails.',
        sliders: [
            ['Silence timeout', '15 s', 45],
            ['Duration limit', '30 min', 62],
            ['Ring duration', '25 s', 38]
        ]
    },
    {
        id: 'data',
        label: 'Data capture',
        title: 'Turn conversations into fields.',
        text: 'Define what to pull from every call as text, a choice, yes/no or a number. A GPT-4o model extracts it and your CRM receives it.',
        chips: ['Text', 'Selector', 'Yes / No', 'Number', 'Sync to GoHighLevel', 'Webhook']
    },
];

export const steps = [
    { title: 'Create the agent', text: 'Write the prompt, choose a voice and language.' },
    { title: 'Add knowledge', text: 'Connect sources so answers stay accurate.' },
    { title: 'Connect a number', text: 'Provision a line and route inbound or run outbound.' },
    { title: 'Review and improve', text: 'Read transcripts, sentiment and extracted data.' },
];

export const securityItems = [
    { icon: Users, title: 'Roles & permissions', text: 'Superadmin, admin and user roles with module-level access.' },
    { icon: ShieldCheck, title: 'Security', text: 'Two-factor authentication and active session management.' },
    { icon: ScrollText, title: 'Audit & analytics', text: 'Platform-wide audit logs and analytics across organizations.' },
    { icon: KeyRound, title: 'API keys', text: 'Create keys for your own systems and revoke them any time.' },
    { icon: Building2, title: 'Organizations', text: 'Superadmins create organizations, manage users and adjust credits.' },
    { icon: History, title: 'Recent activity', text: 'Every account can review its own recent activity history.' },
];