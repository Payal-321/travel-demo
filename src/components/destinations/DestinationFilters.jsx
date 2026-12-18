import { travelTypeOptions } from '../../data/travelCategories.js'
import { regions, budgetOptions, seasonOptions } from '../../data/destinations.js'
import CustomDropdown from '../common/CustomDropdown.jsx'

export function FilterSelect({ id, label, value, options, onChange }) {
  return (
    <CustomDropdown
      id={id}
      label={label}
      value={value}
      options={options}
      onChange={onChange}
    />
  )
}

export function FilterCheckboxes({ legend, values, options, onToggle }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">{legend}</legend>
      <div className="mt-2 space-y-2">
        {options.map((option) => {
          const checked = values.includes(option.value)
          return (
            <label key={option.value} className="flex cursor-pointer items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(option.value)}
                className="h-4 w-4 rounded border-border text-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
              />
              {option.label}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export default function DestinationFilterFields({ state, setParam, toggleType }) {
  return (
    <div className="space-y-5">
      <FilterSelect
        id="filter-region"
        label="Region"
        value={state.region}
        options={regions}
        onChange={(value) => setParam('region', value)}
      />
      <FilterCheckboxes
        legend="Travel type"
        values={state.types ? state.types.split(',').filter(Boolean) : []}
        options={travelTypeOptions}
        onToggle={toggleType}
      />
      <FilterSelect
        id="filter-budget"
        label="Budget"
        value={state.budget}
        options={budgetOptions}
        onChange={(value) => setParam('budget', value)}
      />
      <FilterSelect
        id="filter-season"
        label="Best travel season"
        value={state.season}
        options={seasonOptions}
        onChange={(value) => setParam('season', value)}
      />
    </div>
  )
}
