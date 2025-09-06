import React, { useState } from 'react';
import Step1_PersonalInfo from './Step1_PersonalInfo';
import Step2_DocumentUpload from './Step2_DocumentUpload';
import Step3_Review from './Step3_Review';


export default function ApplicationWizard() {
    const [step, setStep] = useState(1);
    const [data, setData] = useState({});

    const handleSetData = (key, value) => {
        setData(prevData => ({
            ...prevData,
            [key]: value
        }));
    };

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    return (
        <div>
            {/* Stepper */}
            <div className="mb-8">
                <ol className="flex items-center w-full text-sm font-medium text-center text-gray-500 dark:text-gray-400 sm:text-base">
                    <li className={`flex md:w-full items-center ${step >= 1 ? 'text-primary-600 dark:text-primary-500' : ''} sm:after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-200 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10 dark:after:border-gray-700`}>
                        <span className="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-200 dark:after:text-gray-500">
                            {step > 1 ? <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 me-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20"><path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"/></svg> : <span className="me-2">1</span>}
                            Personal <span className="hidden sm:inline-flex sm:ms-2">Info</span>
                        </span>
                    </li>
                    <li className={`flex md:w-full items-center ${step >= 2 ? 'text-primary-600 dark:text-primary-500' : ''} after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-200 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10 dark:after:border-gray-700`}>
                        <span className="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-200 dark:after:text-gray-500">
                            {step > 2 ? <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 me-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20"><path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"/></svg> : <span className="me-2">2</span>}
                            Documents
                        </span>
                    </li>
                    <li className={`flex items-center ${step >= 3 ? 'text-primary-600 dark:text-primary-500' : ''}`}>
                        <span className="me-2">3</span>
                        Review
                    </li>
                </ol>
            </div>

            {/* Step Content */}
            <div>
                {step === 1 && <Step1_PersonalInfo data={data} setData={handleSetData} />}
                {step === 2 && <Step2_DocumentUpload data={data} setData={handleSetData} />}
                {step === 3 && <Step3_Review data={data} />}
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-8">
                {step > 1 && <button onClick={prevStep} className="px-4 py-2 bg-gray-300 rounded">Previous</button>}
                {step < 3 && <button onClick={nextStep} className="px-4 py-2 bg-primary-600 text-white rounded">Next</button>}
                {step === 3 && <button className="px-4 py-2 bg-green-500 text-white rounded">Submit Application</button>}
            </div>
        </div>
    );
}