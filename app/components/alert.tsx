interface AlertProps {
  message: string;
  type?: 'error' | 'success';
}
const Alert = ({ message, type }: AlertProps) => {
  return (
    <div>
      {
        type === 'error' ? (
          <div role="alert" className="absolute mt-2 flex items-start gap-2 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm">
            <svg className="h-5 w-5 text-red-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z" />
            </svg>
            <span className="leading-5">{message}</span>
          </div>

        ) : null
      }
    </div>
  )
}

export default Alert;