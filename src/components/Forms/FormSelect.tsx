import React from 'react';

interface FormSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  className?: string;
  name?: string;
  showLabel?: boolean;
  labelClassName?: string;
  selectClassName?: string;
}

const FormSelect: React.FC<FormSelectProps> = ({
  label,
  value,
  onChange,
  options,
  required = false,
  className = '',
  name,
  showLabel = true,
  labelClassName = 'block text-white font-semibold mb-2',
  selectClassName = 'w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 cursor-pointer'
}) => {
  return (
    <div className={className}>
      {showLabel && (
        <label className={labelClassName}>
          {label} {required && <span className="text-red-400">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className={`${selectClassName} appearance-none`}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
            backgroundPosition: 'right 12px center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '16px',
            paddingRight: '2rem'
          }}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-gray-800 text-white">
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FormSelect;