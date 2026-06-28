import React from 'react';

const Auth = ({ children }) => {
    return (
        <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="flex w-full max-w-4xl py-8 mx-auto items-center justify-center px-4">

                {/* Hero Illustration */}
                <div className="hidden md:block w-1/2 pr-12">
                    <img 
                        draggable="false" 
                        className="w-full object-contain max-h-[480px]" 
                        src="/login_hero.png" 
                        alt="SocialHub Hero" 
                    />
                </div>

                {/* Auth Form Form Container */}
                <div className="flex flex-col gap-3 w-full md:w-96 max-w-sm">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default Auth;