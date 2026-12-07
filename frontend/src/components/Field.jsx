import Icon from "./Icon";

export default function Field({ field, value, error, onChange }) {
  const id = `f-${field.name}`;
  const describedBy = `${id}-msg`;
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>{field.label}</label>
      {field.type === "select" ? (
        <select id={id} name={field.name} value={value} aria-invalid={!!error} aria-describedby={describedBy}
          onChange={(e) => onChange(field.name, e.target.value)}>
          <option value="">Select…</option>
          {field.options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ) : (
        <input id={id} name={field.name} type="number" inputMode="decimal" min={field.min} step={field.step}
          value={value} placeholder={field.integer ? "e.g. 12" : "e.g. 59.90"} autoComplete="off"
          aria-invalid={!!error} aria-describedby={describedBy}
          onChange={(e) => onChange(field.name, e.target.value)} />
      )}
      <small id={describedBy} className={error ? "error-text" : "hint"}>
        {error && <Icon name="error" size={13} />}
        {error || field.hint}
      </small>
    </div>
  );
}
