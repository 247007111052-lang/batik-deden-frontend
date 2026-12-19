/**
 * Purpose: label + kontrol form (input/select) + pesan bantuan atau error. `as` mengganti elemen kontrol.
 * Contract: tidak diatur kontrak (khusus tampilan).
 */
export default function Field({ label, error, hint, as: Control = 'input', className = '', children, ...props }) {
  const id = props.id ?? props.name
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <Control
        id={id}
        className={`input ${error ? 'input-error' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      >
        {children}
      </Control>
      {hint && !error && <p className="field-hint">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}
