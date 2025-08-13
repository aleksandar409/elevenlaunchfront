import React from 'react';

interface FormCheckboxProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

const FormCheckbox: React.FC<FormCheckboxProps> = ({
  label,
  description,
  checked,
  onChange,
  className = ''
}) => {
  return (
    <div className={`p-4 bg-white/5 rounded-lg border border-white/10 ${className}`}>
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 accent-primary-500 cursor-pointer"
        />
        <span className="font-medium text-white select-none">{label}</span>
      </label>
      {description && (
        <small className="block mt-1 text-gray-300 text-sm">
          {description}
        </small>
      )}
    </div>
  );
};

export default FormCheckbox;