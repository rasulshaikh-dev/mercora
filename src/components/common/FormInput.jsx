export function FormInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
  inputMode,
  className = '',
  children,
}) {
  const inputClasses = `mercora-input ${error ? 'is-invalid' : ''} ${className}`.trim();

  return (
    <div>
      <label htmlFor={id} className="mercora-label">
        {label}
      </label>
      {children ? (
        <div className="position-relative">
          <input
            id={id}
            type={type}
            className={inputClasses}
            placeholder={placeholder}
            autoComplete={autoComplete}
            inputMode={inputMode}
            value={value}
            onChange={onChange}
          />
          {children}
        </div>
      ) : (
        <input
          id={id}
          type={type}
          className={inputClasses}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          value={value}
          onChange={onChange}
        />
      )}
      {error && <span className="mercora-field-error">{error}</span>}
    </div>
  );
}
