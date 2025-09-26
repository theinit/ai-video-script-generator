
import React, { useState, useCallback } from 'react';

interface ImageUploaderProps {
  onImageUploaded: (imageBase64: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUploaded }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        if (!file.type.startsWith('image/')) {
            setError('Please select an image file.');
            setPreview(null);
            return;
        }
        setError(null);
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = (reader.result as string).split(',')[1];
            setPreview(reader.result as string);
            onImageUploaded(base64String);
        };
        reader.onerror = () => {
            setError('Failed to read the file.');
        }
        reader.readAsDataURL(file);
    }
  }, [onImageUploaded]);


  return (
    <div className="flex flex-col items-center space-y-4">
        <label htmlFor="file-upload" className="w-full cursor-pointer bg-gray-700 border-2 border-dashed border-gray-500 rounded-lg p-8 text-center hover:border-purple-400 transition-colors">
            <p className="text-gray-400">Drag & drop or click to upload</p>
            <input id="file-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
        </label>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        {preview && (
            <div className="mt-4 p-2 border border-gray-600 rounded-lg">
                <p className="text-center text-sm mb-2 text-gray-300">Image Preview:</p>
                <img src={preview} alt="Upload preview" className="max-h-48 rounded-md" />
            </div>
        )}
    </div>
  );
};

export default ImageUploader;
