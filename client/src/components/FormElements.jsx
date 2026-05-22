import { useState } from 'react';

export const Input = ({ 
  label, 
  error, 
  help,
  required = false,
  className = '', 
  ...props 
}) => {
  return (
    <div className="form-group">
      {label && (
        <label className={required ? 'form-label required' : 'form-label'}>
          {label}
        </label>
      )}
      <input 
        className={`form-input ${error ? 'error' : ''} ${className}`.trim()}
        {...props}
      />
      {error && <div className="form-error">{error}</div>}
      {help && !error && <div className="form-help">{help}</div>}
    </div>
  );
};

export const Select = ({ 
  label, 
  error, 
  help,
  options = [],
  required = false,
  className = '', 
  ...props 
}) => {
  return (
    <div className="form-group">
      {label && (
        <label className={required ? 'form-label required' : 'form-label'}>
          {label}
        </label>
      )}
      <select 
        className={`form-input ${error ? 'error' : ''} ${className}`.trim()}
        {...props}
      >
        <option value="">Select an option</option>
        {options.map((opt, idx) => (
          <option key={idx} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <div className="form-error">{error}</div>}
      {help && !error && <div className="form-help">{help}</div>}
    </div>
  );
};

export const Textarea = ({ 
  label, 
  error, 
  help,
  required = false,
  className = '', 
  ...props 
}) => {
  return (
    <div className="form-group">
      {label && (
        <label className={required ? 'form-label required' : 'form-label'}>
          {label}
        </label>
      )}
      <textarea 
        className={`form-input ${error ? 'error' : ''} ${className}`.trim()}
        {...props}
      />
      {error && <div className="form-error">{error}</div>}
      {help && !error && <div className="form-help">{help}</div>}
    </div>
  );
};

export const Checkbox = ({ label, error, className = '', ...props }) => {
  return (
    <div className="form-check">
      <input 
        type="checkbox"
        className={className}
        {...props}
      />
      {label && <label>{label}</label>}
      {error && <div className="form-error">{error}</div>}
    </div>
  );
};

export const Radio = ({ label, error, className = '', ...props }) => {
  return (
    <div className="form-check">
      <input 
        type="radio"
        className={className}
        {...props}
      />
      {label && <label>{label}</label>}
      {error && <div className="form-error">{error}</div>}
    </div>
  );
};

export const OTPInput = ({ length = 6, value = '', onChange, onComplete }) => {
  const [otp, setOtp] = useState(value.split(''));

  const handleChange = (index, val) => {
    if (!/^\d*$/.test(val)) return;
    
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    
    const otpValue = newOtp.join('');
    onChange?.(otpValue);

    if (otpValue.length === length) {
      onComplete?.(otpValue);
    }

    if (val && index < length - 1) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  return (
    <div className="otp-input-group">
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          id={`otp-${index}`}
          type="text"
          inputMode="numeric"
          maxLength="1"
          className={`otp-input ${otp[index] ? 'filled' : ''}`}
          value={otp[index] || ''}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
        />
      ))}
    </div>
  );
};

export const Form = ({ children, onSubmit, className = '', ...props }) => {
  return (
    <form className={`form ${className}`.trim()} onSubmit={onSubmit} {...props}>
      {children}
    </form>
  );
};

export const FormRow = ({ children, className = '', ...props }) => {
  return (
    <div className={`form-row ${className}`.trim()} {...props}>
      {children}
    </div>
  );
};
