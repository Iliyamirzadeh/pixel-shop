import type { ReactNode } from 'react'
import type { FieldError } from 'react-hook-form'

type FormFieldProps = {
  label: string
  htmlFor: string
  error?: FieldError
  children: ReactNode
}

function FormField({ label, htmlFor, error, children }: FormFieldProps) {
return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && <p className="mt-2 text-xs text-red-400">{error.message}</p>}
    </div>
  )
}

export default FormField