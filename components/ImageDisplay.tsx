
import React from 'react';
import { Loader } from './Loader';

interface ImageDisplayProps {
  title: string;
  src: string | null;
  isLoading?: boolean;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ title, src, isLoading = false }) => {
  return (
    <div className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-center text-gray-300">{title}</h2>
        <div className="relative w-full aspect-square bg-gray-800/50 rounded-lg overflow-hidden border border-gray-700 shadow-lg">
            {src ? (
                <img src={src} alt={title} className="w-full h-full object-contain" />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                    No image loaded
                </div>
            )}
            {isLoading && (
                <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center">
                    <Loader />
                </div>
            )}
        </div>
    </div>
  );
};
