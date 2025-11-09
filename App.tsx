
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { generateAgedImage } from './services/geminiService';
import { fileToDataUri } from './utils/fileUtils';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ImageDisplay } from './components/ImageDisplay';
import { AgeSlider } from './components/AgeSlider';
import { UploadIcon } from './components/Icons';

interface UploadedImage {
  dataUri: string;
  mimeType: string;
}

export default function App() {
  const [originalImage, setOriginalImage] = useState<UploadedImage | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [ageAdjustment, setAgeAdjustment] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const debounceTimeoutRef = useRef<number | null>(null);

  const handleImageUpload = useCallback(async (file: File) => {
    setError(null);
    setIsLoading(true);
    setOriginalImage(null);
    setEditedImage(null);
    setAgeAdjustment(0);
    try {
      const { dataUri, mimeType } = await fileToDataUri(file);
      setOriginalImage({ dataUri, mimeType });
      setEditedImage(dataUri);
    } catch (err) {
      setError('Failed to read the image file. Please try another one.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAgeAdjustment(Number(e.target.value));
  };

  const processImageAging = useCallback(async () => {
    if (!originalImage || ageAdjustment === 0) {
      if (originalImage) {
        setEditedImage(originalImage.dataUri);
      }
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await generateAgedImage(
        originalImage.dataUri,
        originalImage.mimeType,
        ageAdjustment
      );
      setEditedImage(result);
    } catch (err) {
      console.error(err);
      setError('Failed to generate image. The model may not be able to process this request. Please try a different image or adjustment.');
      // Keep the last successful image instead of clearing it
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, ageAdjustment]);

  useEffect(() => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
    
    // Do not process if there is no image
    if (!originalImage) return;

    debounceTimeoutRef.current = window.setTimeout(() => {
      processImageAging();
    }, 500); // 500ms debounce

    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, [ageAdjustment, originalImage, processImageAging]);

  const resetState = () => {
    setOriginalImage(null);
    setEditedImage(null);
    setAgeAdjustment(0);
    setError(null);
    setIsLoading(false);
  };


  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        {!originalImage && !isLoading && <ImageUploader onImageUpload={handleImageUpload} />}
        {isLoading && !originalImage && (
             <div className="flex flex-col items-center justify-center h-64 text-center">
                 <UploadIcon className="w-16 h-16 text-indigo-400 animate-pulse" />
                <p className="mt-4 text-lg text-gray-400">Processing your image...</p>
             </div>
        )}
        
        {originalImage && (
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <ImageDisplay title="Original" src={originalImage.dataUri} />
              <div className="flex flex-col gap-6 sticky top-8">
                <ImageDisplay title="Edited" src={editedImage} isLoading={isLoading} />
                 {error && <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg text-center">{error}</div>}
              </div>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 mt-4">
              <AgeSlider 
                value={ageAdjustment} 
                onChange={handleSliderChange}
              />
              <div className="flex justify-center mt-6">
                <button
                  onClick={resetState}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300"
                >
                  Upload New Image
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
