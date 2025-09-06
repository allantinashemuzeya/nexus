import React from 'react';

export default function Step3_Review({ data }) {
    return (
        <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">Review Your Application</h3>
            <div>
                <h4 className="font-bold">Personal Information</h4>
                <p>First Name: {data.first_name}</p>
                <p>Last Name: {data.last_name}</p>
                <p>Email: {data.email}</p>
                <p>Phone: {data.phone}</p>
            </div>
            <div className="mt-4">
                <h4 className="font-bold">Documents</h4>
                {/* This will be populated with uploaded file names later */}
                <p>No documents uploaded yet.</p>
            </div>
        </div>
    );
}
