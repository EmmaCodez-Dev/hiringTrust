export const site = {
    brandName: 'HiringTrust', icon: '/src/assets/images/logo/icon.webp', logo: '/src/assets/images/logo/logo.webp', nav: [{id: 'home', label: 'Home', path: '/'}, {id: 'findJob', label: 'Find jobs', path: '/find-jobs'}, {id: 'forEmployers ', label: 'For employers', path: '/for-employers'}, {id: 'pricing', label: 'Pricing', path: '/pricing'}, {id: 'signIn', label: 'Sign in', path: '/sign-in'},], //
    howItWorks: [{
        num: '1', title: 'Post or find a job', description: 'Every employer is checked first.',
    }, {
        num: '2', title: 'Apply and track', description: 'Status updates reach you instantly.'
    }, {
        num: '3', title: 'Interview and hire', description: 'Pick a time, meet, get an offer.'
    }], //
    featuredJobs: [
        {id: 'frontend', title: 'Frontend Developer', stack: 'React, TypeScript', company: 'Paystream Labs', location: 'Lagos', role: 'Build our merchant dashboard in React and TypeScript', details: 'Hybrid , Lagos 2+ years closes 30 January', isVerified: true, pay: 650000, currency: 'NGN'},

        {
            id: 'mobile', title: 'Mobile Developer (Flutter)', stack: 'React, TypeScript', company: 'Kudi Health', location: 'Remote', role: 'A flutter developer, who will be responsible for cleaning the app, fix bug, give newsltter and updates to our users.', details: 'Hybrid , Lagos 2+ years', isVerified: false, pay: 800000, currency: 'NGN'
        },

        {id: 'backend', title: 'Backend Developer (Node)', stack: 'React, TypeScript', company: 'Farmgrid', location: 'Abuja', role: 'Managing our database and fixing bug, security.', details: 'Abuja', isVerified: true, pay: 2000, currency: 'USD'},],
    findJobs: [
        {
            id: 'react-native',
            title: 'React Native Developer',
            stack: 'React Native, TypeScript',
            company: 'PayBridge',
            location: 'Lagos',
            role: 'Build and improve our mobile wallet for Android and iOS.',
            details: 'Hybrid, Lagos. 2+ years. Closes 15 February',
            isVerified: true,
            pay: 700000,
            currency: 'NGN',
            featured: true,
            promotionStatus: 'active',
            featuredUntil: '2027-01-30'
        },
        {
            id: 'fullstack',
            title: 'Full Stack Developer',
            stack: 'React, Node, MongoDB',
            company: 'ShopNaija',
            location: 'Ibadan',
            role: 'Own features from the store front to the database.',
            details: 'Onsite, Ibadan. 3+ years. Closes 20 February',
            isVerified: false,
            pay: 850000,
            currency: 'NGN',
            featured: false,
            promotionStatus: 'none',
            featuredUntil: null
        },
        {
            id: 'python',
            title: 'Python Developer',
            stack: 'Python, Django, PostgreSQL',
            company: 'EduSpring',
            location: 'Remote',
            role: 'Build the APIs behind our online learning platform.',
            details: 'Remote. 2+ years. Closes 28 February',
            isVerified: true,
            pay: 1800,
            currency: 'USD',
            featured: true,
            promotionStatus: 'active',
            featuredUntil: '2027-01-30'
        },
        {
            id: 'devops',
            title: 'DevOps Engineer',
            stack: 'Docker, AWS, Linux',
            company: 'CloudNest',
            location: 'Abuja',
            role: 'Keep our servers and deployments reliable.',
            details: 'Hybrid, Abuja. 4+ years. Closes 10 February',
            isVerified: true,
            pay: 2500,
            currency: 'USD',
            featured: false,
            promotionStatus: 'none',
            featuredUntil: null
        },
        {
            id: 'ui-ux',
            title: 'UI/UX Designer',
            stack: 'Figma, Prototyping',
            company: 'PixelHaus',
            location: 'Lagos',
            role: 'Design clear screens for our web and mobile products.',
            details: 'Hybrid, Lagos. 2+ years. Closes 18 February',
            isVerified: false,
            pay: 500000,
            currency: 'NGN',
            featured: true,
            promotionStatus: 'active',
            featuredUntil: '2027-01-30'
        },
        {
            id: 'php',
            title: 'PHP Developer (Laravel)',
            stack: 'PHP, Laravel, MySQL',
            company: 'LogiTrack',
            location: 'Port Harcourt',
            role: 'Maintain our delivery tracking system.',
            details: 'Onsite, Port Harcourt. 3+ years. Closes 25 February',
            isVerified: true,
            pay: 600000,
            currency: 'NGN',
            featured: false,
            promotionStatus: 'none',
            featuredUntil: null
        },
        {
            id: 'android',
            title: 'Android Developer (Kotlin)',
            stack: 'Kotlin, Android',
            company: 'MediLink',
            location: 'Enugu',
            role: 'Develop our app for booking clinic visits.',
            details: 'Hybrid, Enugu. 2+ years. Closes 12 February',
            isVerified: false,
            pay: 650000,
            currency: 'NGN',
            featured: false,
            promotionStatus: 'none',
            featuredUntil: null
        },
        {
            id: 'data',
            title: 'Data Analyst',
            stack: 'SQL, Python, Power BI',
            company: 'AgroInsight',
            location: 'Kano',
            role: 'Turn farm and sales data into simple reports.',
            details: 'Onsite, Kano. 1+ year. Closes 5 March',
            isVerified: true,
            pay: 450000,
            currency: 'NGN',
            featured: false,
            promotionStatus: 'none',
            featuredUntil: null
        },
        {
            id: 'qa',
            title: 'QA Engineer',
            stack: 'Cypress, Playwright',
            company: 'TrustPay',
            location: 'Remote',
            role: 'Test new releases and catch bugs before users do.',
            details: 'Remote. 2+ years. Closes 8 March',
            isVerified: true,
            pay: 1500,
            currency: 'USD',
            featured: false,
            promotionStatus: 'none',
            featuredUntil: null
        },
        {
            id: 'junior-frontend',
            title: 'Junior Frontend Developer',
            stack: 'HTML, CSS, JavaScript, React',
            company: 'StartHub',
            location: 'Lagos',
            role: 'Learn with our team while building landing pages and dashboards.',
            details: 'Onsite, Lagos. 0-1 year. Closes 15 March',
            isVerified: false,
            pay: 300000,
            currency: 'NGN',
            featured: false,
            promotionStatus: 'none',
            featuredUntil: null
        },
    ],

    footer: [{
        label: 'About  '
    }, {
        label: '• Help  '
    }, {
        label: '• Privacy  '
    }, {
        label: '• Terms '
    }]


}