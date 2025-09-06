import React from 'react';

export default function SuccessStories({ successStories }) {
    return (
        <section className="bg-white dark:bg-gray-900">
            <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16">
                <h2 className="mb-8 text-3xl font-extrabold tracking-tight leading-tight text-center text-gray-900 lg:mb-16 dark:text-white md:text-4xl">Success Stories</h2>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {successStories.map((story) => (
                        <div key={story.id} className="p-6 bg-gray-50 rounded-lg shadow-md dark:bg-gray-800">
                            <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-primary-100 lg:h-12 lg:w-12 dark:bg-primary-900">
                                {/* Placeholder for an image or icon */}
                                <svg className="w-5 h-5 text-primary-600 lg:w-6 lg:h-6 dark:text-primary-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path></svg>
                            </div>
                            <h3 className="mb-2 text-xl font-bold dark:text-white">{story.name}</h3>
                            <p className="text-gray-500 dark:text-gray-400">{story.story}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
