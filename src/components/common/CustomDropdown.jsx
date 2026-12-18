import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { inputClasses } from './FormField.jsx'

const sizeClasses = {
  md: 'px-3.5 py-2.5 text-sm',
  sm: 'px-3 py-2 text-sm',
}

/**
 * Custom accessible dropdown (listbox pattern).
 * options: [{ value, label }], onChange: (value) => void
 */
export default function CustomDropdown({
  id,
  label,
  ariaLabel,
  value,
  options,
  onChange,
  size = 'md',
  placeholder = 'Select an option',
  disabled = false,
  className = '',
}) {
  const generatedId = useId()
  const dropdownId = id ?? generatedId
  const listboxId = `${dropdownId}-listbox`

  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const listRef = useRef(null)
  const typeaheadRef = useRef({ buffer: '', timer: null })

  const selectedIndex = options.findIndex((option) => String(option.value) === String(value))
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null

  const openMenu = () => {
    if (disabled) return
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0)
    setOpen(true)
  }

  const closeMenu = (returnFocus = false) => {
    setOpen(false)
    if (returnFocus) triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  // Scrolls the active option into view INSIDE the popup list only —
  // never uses scrollIntoView/focus defaults, which would scroll the page.
  const scrollListToActive = (index) => {
    const list = listRef.current
    if (!list) return
    const option = list.querySelector(`[id="${listboxId}-option-${index}"]`)
    if (!option) return
    const optionTop = option.offsetTop
    const optionBottom = optionTop + option.offsetHeight
    if (optionTop < list.scrollTop) {
      list.scrollTop = optionTop
    } else if (optionBottom > list.scrollTop + list.clientHeight) {
      list.scrollTop = optionBottom - list.clientHeight
    }
  }

  useEffect(() => {
    if (!open) return undefined
    const frame = requestAnimationFrame(() => {
      listRef.current?.focus({ preventScroll: true })
      scrollListToActive(activeIndex)
    })
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, activeIndex])

  const selectIndex = (index) => {
    const option = options[index]
    if (!option) return
    onChange(option.value)
    closeMenu(true)
  }

  const moveActive = (delta) => {
    setActiveIndex((prev) => {
      const next = Math.min(Math.max(prev + delta, 0), options.length - 1)
      return next
    })
  }

  const handleListKeyDown = (event) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        moveActive(1)
        break
      case 'ArrowUp':
        event.preventDefault()
        moveActive(-1)
        break
      case 'Home':
        event.preventDefault()
        setActiveIndex(0)
        break
      case 'End':
        event.preventDefault()
        setActiveIndex(options.length - 1)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        selectIndex(activeIndex)
        break
      case 'Escape':
        event.preventDefault()
        closeMenu(true)
        break
      case 'Tab':
        setOpen(false)
        break
      default: {
        if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
          const state = typeaheadRef.current
          window.clearTimeout(state.timer)
          state.buffer += event.key.toLowerCase()
          state.timer = window.setTimeout(() => {
            state.buffer = ''
          }, 600)
          const match = options.findIndex((option) =>
            option.label.toLowerCase().startsWith(state.buffer),
          )
          if (match >= 0) setActiveIndex(match)
        }
      }
    }
  }

  const handleTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      openMenu()
    } else if (event.key === 'Escape') {
      closeMenu()
    }
  }

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      {label ? (
        <label htmlFor={dropdownId} className="text-sm font-semibold text-ink">
          {label}
        </label>
      ) : null}

      <button
        ref={triggerRef}
        id={dropdownId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label ? undefined : ariaLabel}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={open ? `${listboxId}-option-${activeIndex}` : undefined}
        disabled={disabled}
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={`${inputClasses} ${sizeClasses[size]} mt-1.5 flex w-full items-center justify-between gap-2 text-left ${
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
        }`}
      >
        <span className={selected ? 'truncate text-ink' : 'truncate text-muted'}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label={label ?? ariaLabel ?? placeholder}
          tabIndex={-1}
          onKeyDown={handleListKeyDown}
          className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-lg border border-border bg-surface py-1 shadow-card focus:outline-none"
        >
          {options.length === 0 ? (
            <li role="presentation" className="px-3 py-2 text-sm text-muted">
              No options
            </li>
          ) : (
            options.map((option, index) => {
              const isSelected = String(option.value) === String(value)
              const isActive = index === activeIndex
              return (
                <li
                  key={option.value}
                  id={`${listboxId}-option-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  data-active={isActive ? 'true' : undefined}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => selectIndex(index)}
                  className={`flex cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-sm ${
                    isActive ? 'bg-primary/10 text-ink' : 'text-ink'
                  }`}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected ? (
                    <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  ) : null}
                </li>
              )
            })
          )}
        </ul>
      ) : null}
    </div>
  )
}
