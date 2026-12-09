// Routes of the JeevaAI app (see src/App.jsx)
export const LOGIN_PATH = '/login';
export const SIGNUP_PATH = '/register';

export const navLinks = [
    { label: 'Try demo', href: '#try-demo' },
    { label: 'Live call', href: '#demo' },
    { label: 'Platform', href: '#features' },
    { label: 'Agent builder', href: '#builder' },
    { label: 'Industries', href: '#industries' },
    { label: 'Languages', href: '#reach' },
];

export const footerColumns = [{
        title: 'Platform',
        links: [
            { label: 'Try demo', href: '#try-demo' }, { label: 'Live call', href: '#demo' }, { label: 'Features', href: '#features' },
            { label: 'Agent builder', href: '#builder' }, { label: 'Campaigns', href: '#campaigns' }
        ]
    },
    {
        title: 'Solutions',
        links: [
            { label: 'Industries', href: '#industries' }, { label: 'How it works', href: '#how' },
            { label: 'Languages', href: '#reach' }, { label: 'Security', href: '#security' }
        ]
    },
    {
        title: 'Account',
        links: [
            { label: 'FAQ', href: '#faq' }, { label: 'Log in', to: '/login' }, { label: 'Create account', to: '/register' }
        ]
    },
];