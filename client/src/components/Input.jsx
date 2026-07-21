import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import styles from './Input.module.css';

export function Input({
  label,
  type = 'text',
  error,
  helper,
  className = '',
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div className={`${styles.wrapper} ${className}`}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.inputWrapper}>
        <input
          type={inputType}
          className={`${styles.input} ${error ? styles.error : ''}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            className={styles.passwordToggle}
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <span className={styles.errorText}>{error}</span>}
      {helper && !error && <span className={styles.helper}>{helper}</span>}
    </div>
  );
}

export function Textarea({
  label,
  error,
  helper,
  maxLength,
  className = '',
  value = '',
  ...props
}) {
  return (
    <div className={`${styles.wrapper} ${className}`}>
      {label && <label className={styles.label}>{label}</label>}
      <textarea
        value={value}
        className={`${styles.input} ${styles.textarea} ${error ? styles.error : ''}`}
        maxLength={maxLength}
        {...props}
      />
      <div className={styles.footer}>
        {error && <span className={styles.errorText}>{error}</span>}
        {helper && !error && <span className={styles.helper}>{helper}</span>}
        {maxLength && (
          <span className={styles.counter}>{value.length}/{maxLength}</span>
        )}
      </div>
    </div>
  );
}
