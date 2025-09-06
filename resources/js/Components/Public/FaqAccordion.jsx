import React, { useState } from 'react';

export default function FaqAccordion({ faqs }) {
    const [open, setOpen] = useState(null);

    const toggle = (index) => {
        if (open === index) {
            return setOpen(null);
        }
        setOpen(index);
    };

    return (
        <section className="bg-white dark:bg-gray-900">
            <div className="py-8 px-4 mx-auto max-w-screen-xl sm:py-16 lg:px-6">
                <h2 className="mb-8 text-3xl font-extrabold tracking-tight leading-tight text-center text-gray-900 lg:mb-16 dark:text-white md:text-4xl">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={faq.id}>
                            <button
                                onClick={() => toggle(index)}
                                className="flex justify-between items-center p-5 w-full font-medium text-left text-gray-500 rounded-lg border border-gray-200 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
                            >
                                <span>{faq.question}</span>
                                <svg className={`w-6 h-6 shrink-0 ${open === index ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                            </button>
                            <div className={`p-5 border border-t-0 border-gray-200 dark:border-gray-700 ${open === index ? '' : 'hidden'}`}>
                                <p className="text-gray-500 dark:text-gray-400">{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
