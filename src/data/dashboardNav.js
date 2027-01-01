const link = (base, label, slug = '') => ({label, path: slug ? `${base}/${slug}` : base})

export const dashboardNav = {
    developer: ['Dashboard', 'Find jobs', 'Applications', 'Interviews', 'Messages', 'Notifications', 'Profile', 'Settings']
        .map((label) => link('/developer', label, label === 'Dashboard' ? '' : label.toLowerCase().replace(' ', '-'))),
    employer: ['Dashboard', 'Jobs', 'Post job', 'Applicants', 'Interviews', 'Messages', 'Notifications', 'Profile', 'Premium', 'Settings']
        .map((label) => link('/employer', label, label === 'Dashboard' ? '' : label.toLowerCase().replace(' ', '-'))),
}

export const bottomTabs = {
    developer: ['Dashboard', 'Find jobs', 'Applications', 'Messages', 'Settings'],
    employer: ['Dashboard', 'Jobs', 'Applicants', 'Messages', 'Settings'],
}