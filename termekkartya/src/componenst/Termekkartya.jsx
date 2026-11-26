export function akciosAr(termek) {
  if (termek.akcio === 0) return termek.ar;
  return Math.round((termek.ar * (1 - termek.akcio / 100)) / 10) * 10;
}

export function formazAr(ar) {
  return `${ar.toLocaleString('hu-HU')} Ft`;
}

export default function TermekKartya({ nev, ar, akcio, keszlet, ertekeles }) {
  const kerekErtekeles = Math.round(ertekeles);
  const csillagok = '★'.repeat(kerekErtekeles) + '☆'.repeat(5 - kerekErtekeles);

  return (
    <div
      style={{
        position: 'relative',
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
        opacity: keszlet === 0 ? 0.5 : 1,
      }}
    >
      {akcio > 0 && (
        <span
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            backgroundColor: 'red',
            color: 'white',
            padding: '2px 6px',
            borderRadius: '4px',
            fontWeight: 'bold',
          }}
        >
          −{akcio}%
        </span>
      )}

      <h3>{nev}</h3>

      <div>{csillagok}</div>

      <div style={{ margin: '10px 0' }}>
        {akcio > 0 ? (
          <>
            <span style={{ textDecoration: 'line-through', marginRight: '8px' }}>
              {formazAr(ar)}
            </span>
            <span style={{ color: 'red', fontWeight: 'bold' }}>
              {formazAr(akciosAr({ ar, akcio }))}
            </span>
          </>
        ) : (
          <span style={{ fontWeight: 'bold' }}>{formazAr(ar)}</span>
        )}
      </div>

      <div style={{ marginBottom: '10px' }}>
        {keszlet === 0 ? (
          <span style={{ color: 'red' }}>Elfogyott</span>
        ) : keszlet < 5 ? (
          <span style={{ color: 'orange' }}>Utolsó {keszlet} darab!</span>
        ) : (
          <span style={{ color: 'green' }}>Raktáron</span>
        )}
      </div>

      <button disabled={keszlet === 0}>Kosárba</button>
    </div>
  );
}
