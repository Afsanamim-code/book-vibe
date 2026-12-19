import React from 'react';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 px-6">
            <div className="text-center max-w-lg">
                
                <p className="text-8xl font-extrabold text-primary">
                    404
                </p>

                <h1 className="mt-6 text-3xl md:text-4xl font-bold">
                    Page Not Found
                </h1>

                <p className="mt-4 text-base-content/60">
                    Sorry, the page you are looking for doesn't exist or may
                    have been moved.
                </p>

                <div className="mt-8 flex justify-center gap-4">
                    <button
                        onClick={() => window.history.back()}
                        className="btn btn-outline"
                    >
                        Go Back
                    </button>
                    <Link href="/" className="btn btn-primary">
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;

