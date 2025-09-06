import React, { useState } from 'react';
import { BellIcon } from '@heroicons/react/24/outline';

export default function NotificationBell() {
    const [isOpen, setIsOpen] = useState(false);
    const notifications = [
        { id: 1, text: 'You have a new message from John Doe.' },
        { id: 2, text: 'Your application has been approved.' },
    ];
    const unreadCount = notifications.length;

    return (
        <div className="relative">
            <button onClick={() => setIsOpen(!isOpen)} className="relative">
                <BellIcon className="h-6 w-6 text-gray-500" />
                {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                        {unreadCount}
                    </span>
                )}
            </button>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden z-20">
                    <div className="py-2">
                        <div className="px-4 py-2 border-b dark:border-gray-700">
                            <h3 className="font-bold text-gray-900 dark:text-gray-100">Notifications</h3>
                        </div>
                        <div className="divide-y divide-gray-100 dark:divide-gray-700">
                            {notifications.map(notification => (
                                <a key={notification.id} href="#" className="block px-4 py-3 text-sm text-gray-600 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                                    {notification.text}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
