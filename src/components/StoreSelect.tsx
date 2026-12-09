type StoreSelectProps = {
  label: string
  placeholder: string
  stores: readonly { id: string; name: string }[]
  value: string
  onChange: (id: string) => void
}

export default function StoreSelect({
  label,
  placeholder,
  stores,
  value,
  onChange,
}: StoreSelectProps) {
  return (
    <label>
      {label}
      <select value={value} onChange={event => onChange(event.target.value)}>
        <option value="">{placeholder}</option>

        {stores.map(store => (
          <option key={store.id} value={store.id}>
            {store.name}
          </option>
        ))}
      </select>
    </label>
  )
}