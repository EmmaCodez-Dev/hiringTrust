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
        {id: 'frontend', title: 'Frontend Developer', company: 'Paystream Labs', location: 'Lagos', role: 'Build our merchant dashboard in React and TypeScript', details: 'Hybrid , Lagos 2+ years closes 30 January', isVerified: true, pay: 650000, currency: 'NGN'},

        {
            id: 'mobile', title: 'Mobile Developer (Flutter)', company: 'Kudi Health', location: 'Remote', role: 'A flutter developer, who will be responsible for cleaning the app, fix bug, give newsltter and updates to our users.', details: 'Hybrid , Lagos 2+ years', isVerified: false, pay: 800000, currency: 'NGN'
        },

        {id: 'backend', title: 'Backend Developer (Node)', company: 'Farmgrid', location: 'Abuja', role: 'Managing our database and fixing bug, security.', details: 'Abuja', isVerified: true, pay: 2000, currency: 'USD'},],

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