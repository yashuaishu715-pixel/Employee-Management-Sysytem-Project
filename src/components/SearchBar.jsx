export default function SearchBar({ value, onChange, right }) {
  return (
    <div className="row" style={{ justifyContent: 'space-between' }}>
      <input
        className="input"
        placeholder="Search by name, email, department or role…"
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ flex: 1, minWidth: 220 }}
      />
      {right}
    </div>
  )
}
