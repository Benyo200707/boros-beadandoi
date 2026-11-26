function Keszsegek({ lista }) {
  return (
    <div>
      <h3>Készségeim ({lista.length})</h3>
      <ul style={{ display: 'flex', gap: 8, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
        {lista.map((elem, index) => (
          <li key={index} style={{ border: '1px solid black', borderRadius: 12, padding: '2px 8px' }}>
            {elem}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Keszsegek;
