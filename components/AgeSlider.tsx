
import React from 'react';

interface AgeSliderProps {
    value: number;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const AgeSlider: React.FC<AgeSliderProps> = ({ value, onChange }) => {
    const getAgeLabel = () => {
        if (value < 0) return `Younger (${value})`;
        if (value > 0) return `Older (+${value})`;
        return 'Original Age';
    }

    return (
        <div className="flex flex-col items-center gap-4">
            <label htmlFor="age-slider" className="text-lg font-medium text-gray-300">
                Age Timeline
            </label>
            <div className="w-full flex items-center gap-4">
                 <span className="text-sm text-gray-400 whitespace-nowrap">Younger</span>
                 <input
                    id="age-slider"
                    type="range"
                    min="-50"
                    max="50"
                    value={value}
                    onChange={onChange}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-lg"
                 />
                 <span className="text-sm text-gray-400">Older</span>
            </div>
            <div className="text-center font-mono text-indigo-300 bg-gray-900/50 px-3 py-1 rounded-md">
                {getAgeLabel()}
            </div>
        </div>
    );
};
