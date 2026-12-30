/* eslint-disable react/prop-types */
import { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const PasswordInput = ({
  id,
  name,
  value,
  onChange,
  placeholder,
  autoComplete,
  required = true,
  error,
  helper,
  describedBy,
}) => {
  const [visible, setVisible] = useState(false);
  const errorId = error ? `${id}-error` : null;
  const helperId = helper ? `${id}-help` : null;
  const ariaDescribedBy = [errorId, helperId, describedBy].filter(Boolean).join(' ') || undefined;

  return (
    <div>
      <div className="relative">
        <input
          type={visible ? 'text' : 'password'}
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={ariaDescribedBy}
          className={`input-field pr-11 ${error ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
        >
          {visible ? <FiEyeOff className="h-4 w-4" aria-hidden="true" /> : <FiEye className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
      {helper && !error && (
        <p id={helperId} className="mt-1.5 text-xs leading-relaxed text-stone-500">
          {helper}
        </p>
      )}
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
};

export default PasswordInput;
