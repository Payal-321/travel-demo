import CustomDropdown from './CustomDropdown.jsx'

export default function SortDropdown({ value, onChange, options, label = 'Sort by' }) {
  return (
    <div className="flex items-center gap-2">
      <CustomDropdown
        size="sm"
        ariaLabel={label}
        value={value}
        options={options}
        onChange={onChange}
        className="w-auto min-w-40 [&>button]:mt-0"
      />
    </div>
  )
}
