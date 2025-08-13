import React from 'react';

interface FormTextareaProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  rows?: number;
  className?: string;
}

const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  placeholder,
  value,
  onChange,
  required = false,
  rows = 4,
  className = ''
}) => {
  return (
    <div className={`mb-6 ${className}`}>
      <label className="block mb-2 font-medium text-gray-300">
        {label}
      </label>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        rows={rows}
        className="w-full p-3 border border-white/20 rounded-lg bg-white/5 text-white text-base focus:outline-none focus:border-primary-500 focus:bg-white/8 transition-colors resize-y min-h-[100px]"
      />
    </div>
  );
};

export default FormTextarea;