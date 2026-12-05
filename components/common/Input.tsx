
import React from 'react';

interface InputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  type?: 'text' | 'textarea' | 'password' | 'email';
  required?: boolean;
  datalistId?: string;
  datalistOptions?: string[];
}

const Input: React.FC<InputProps> = ({ label, name, value, onChange, placeholder, type = 'text', required = true, datalistId, datalistOptions }) => {
  const commonClasses = "w-full px-4 py-2 mt-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-300";
  
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-slate-700 font-semibold">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={3}
          className={commonClasses}
        />
      ) : (
        <>
          <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className={commonClasses}
            list={datalistId}
          />
          {datalistId && datalistOptions && (
            <datalist id={datalistId}>
              {datalistOptions.map(option => <option key={option} value={option} />)}
            </datalist>
          )}
        </>
      )}
    </div>
  );
};

export default Input;
