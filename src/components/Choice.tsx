type Props<T extends string> = {
  legend: string
  name: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  /** Nhãn dài: 2 cột trên điện thoại */
  wide?: boolean
}

export default function Choice<T extends string>({ legend, name, value, options, onChange, wide }: Props<T>) {
  return (
    <fieldset>
      <legend className="mb-2 font-bold">{legend}</legend>
      <div className={`grid gap-2 ${wide ? 'grid-cols-2 sm:grid-cols-4' : options.length > 6 ? 'grid-cols-4 sm:grid-cols-8' : 'auto-cols-fr grid-flow-col'}`}>
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex min-h-11 cursor-pointer items-center justify-center rounded-button border-2 px-2 text-center font-bold ${value === option.value ? 'selected border-accent' : 'border-line'} has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent`}
          >
            <input type="radio" name={name} className="sr-only" checked={value === option.value} onChange={() => onChange(option.value)} />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
