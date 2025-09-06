import React from 'react';

export default function ProgramsGrid({ programs }) {
    return (
        <section className="bg-gray-50 dark:bg-gray-800">
            <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16">
                <h2 className="mb-8 text-3xl font-extrabold tracking-tight leading-tight text-center text-gray-900 lg:mb-16 dark:text-white md:text-4xl">Our Programs</h2>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {programs.map((program) => (
                        <div key={program.id} className="p-6 bg-white rounded-lg shadow-md dark:bg-gray-700">
                            <h3 className="mb-2 text-xl font-bold dark:text-white">{program.name}</h3>
                            <p className="text-gray-500 dark:text-gray-400">{program.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
