/** Etiqueta de sección estilo editorial: “— (01) NOSOTRAS”. */
export default function SectionLabel({ index, children, className = '', light = false }) {
  return (
    <span className={`label ${className}`} style={light ? { color: 'rgba(244,239,232,0.6)' } : undefined}>
      <span aria-hidden="true" style={{ width: '1.6rem', height: 1, background: 'currentColor', display: 'inline-block' }} />
      {index && <span>({index})</span>}
      {children}
    </span>
  );
}
