
import React from 'react';

interface CompanyInputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
}

export const CompanyInput: React.FC<CompanyInputProps> = ({ label, value, onChange, placeholder }) => {
  return (
    <div>
      <label htmlFor={label.toLowerCase()} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <textarea
        id={label.toLowerCase()}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={6}
        className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500 transition-colors"
      />
    </div>
  );
};
