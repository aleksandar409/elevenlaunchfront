import React from 'react';

interface FormSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  className?: string;
}

const FormSelect: React.FC<FormSelectProps> = ({
  label,
  value,
  onChange,
  options,
  required = false,
  className = ''
}) => {
  return (
    <div className={`mb-6 ${className}`}>
      <label className="block mb-2 font-medium text-gray-300">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full p-3 border border-white/20 rounded-lg bg-white/5 text-white text-base focus:outline-none focus:border-primary-500 focus:bg-white/8 transition-colors cursor-pointer"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-dark-200 text-white">
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FormSelect;