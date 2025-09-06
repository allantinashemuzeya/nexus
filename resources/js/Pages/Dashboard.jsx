import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ auth, application, resources }) {
    // Dummy data for now, to be replaced with data from controller
    application = application || { status: 'Not Started' };
    resources = resources || [
        { id: 1, title: 'UITM Official Website', url: 'https://en.uitm.edu.eu/' },
        { id: 2, title: 'Student Handbook', url: '#' },
        { id: 3, title: 'Campus Map', url: '#' },
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Welcome Banner */}
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg mb-6">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Welcome, {auth.user.name}!</h3>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                Your application status is: <span className="font-semibold text-primary-600 dark:text-primary-400">{application.status}</span>
                            </p>
                        </div>
                    </div>

                    {/* Application Progress Bar */}
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg mb-6">
                        <div className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">Application Progress</h3>
                            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                                <div className="bg-primary-600 h-2.5 rounded-full" style={{ width: '45%' }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Next Step Card */}
                        <div className="md:col-span-2 bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                            <div className="p-6">
                                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Next Step</h3>
                                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 mb-4">
                                    Complete your personal information.
                                </p>
                                <a href="#" className="inline-flex items-center px-4 py-2 bg-primary-700 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-600 active:bg-primary-800 focus:outline-none focus:border-primary-800 focus:ring ring-primary-300 disabled:opacity-25 transition ease-in-out duration-150">
                                    Continue Application
                                </a>
                            </div>
                        </div>

                        {/* Notifications Panel */}
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                            <div className="p-6">
                                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Notifications</h3>
                                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                    You have no new notifications.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Resources Hub */}
                    <div className="mt-6 bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">Resources</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {resources.map((resource) => (
                                    <a key={resource.id} href={resource.url} target="_blank" rel="noopener noreferrer" className="p-6 bg-gray-50 dark:bg-gray-700 rounded-lg shadow-md hover:bg-gray-100 dark:hover:bg-gray-600 transition ease-in-out duration-150">
                                        <h4 className="text-md font-bold dark:text-white">{resource.title}</h4>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}