import React from 'react';

interface FormInputProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  min?: string;
  max?: string;
  step?: string;
  maxLength?: number;
  accept?: string;
  className?: string;
  disabled?: boolean;
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
  min,
  max,
  step,
  maxLength,
  accept,
  className = '',
  disabled = false
}) => {
  return (
    <div className={`mb-6 ${className}`}>
      <label className="block mb-2 font-medium text-gray-300">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        min={min}
        max={max}
        step={step}
        maxLength={maxLength}
        accept={accept}
        className={`w-full p-3 border border-white/20 rounded-lg bg-white/5 text-white text-base focus:outline-none focus:border-primary-500 focus:bg-white/8 transition-colors ${disabled ? 'bg-white/10' : ''}`}
        disabled={disabled}
      />
    </div>
  );
};

export default FormInput;