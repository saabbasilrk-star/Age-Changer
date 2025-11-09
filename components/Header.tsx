
import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="text-center p-6 border-b border-gray-700/50">
            <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                Gemini Age Timeline Editor
            </h1>
            <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
                Upload a portrait and use the slider to travel through time. See yourself younger or older in seconds.
            </p>
        </header>
    );
};
