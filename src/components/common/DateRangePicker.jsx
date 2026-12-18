import CalendarDatePicker from './CalendarDatePicker.jsx'

export default function DateRangePicker({
  checkIn,
  checkOut,
  onCheckInChange,
  onCheckOutChange,
  idPrefix = 'dates',
  error,
  min,
}) {
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <CalendarDatePicker
          id={`${idPrefix}-check-in`}
          label="Check-in"
          value={checkIn}
          onChange={onCheckInChange}
          min={min}
          error={Boolean(error && !checkIn)}
        />
        <CalendarDatePicker
          id={`${idPrefix}-check-out`}
          label="Check-out"
          value={checkOut}
          onChange={(value) => onCheckOutChange(value)}
          min={checkIn || min}
          error={Boolean(error && !checkOut)}
        />
      </div>
      {error ? (
        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
          ⚠ {error}
        </p>
      ) : null}
    </div>
  )
}
