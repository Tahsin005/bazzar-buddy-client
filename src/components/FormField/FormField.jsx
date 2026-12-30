/* eslint-disable react/prop-types */
import { FiAlertCircle } from 'react-icons/fi';

export const FieldError = ({ id, children }) => {
  if (!children) return null;
  return (
    <p id={id} className="field-error flex items-start gap-1.5">
      <FiAlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
};

export const FormAlert = ({ children }) => {
  if (!children) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
    >
      <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
};

export const FieldHint = ({ id, children }) => {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 text-xs leading-relaxed text-stone-500">
      {children}
    </p>
  );
};
