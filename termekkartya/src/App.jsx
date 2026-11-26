import TermekKartya, { akciosAr, formazAr } from './componenst/Termekkartya.jsx';
import Kategoria from './componenst/Kategoria.jsx';
import './App.css';

const TERMEKEK = [
  { id: 1, nev: 'Gaming Egér', kategoria: 'Periféria', ar: 7990, akcio: 20, keszlet: 12, ertekeles: 4.5 },
  { id: 2, nev: 'Mechanikus Billentyűzet', kategoria: 'Periféria', ar: 24990, akcio: 0, keszlet: 3, ertekeles: 3.9 },
  { id: 3, nev: 'Webkamera Full HD', kategoria: 'Periféria', ar: 14990, akcio: 10, keszlet: 0, ertekeles: 4.2 },
  { id: 4, nev: '27" IPS Monitor', kategoria: 'Monitor', ar: 69990, akcio: 15, keszlet: 6, ertekeles: 4.8 },
  { id: 5, nev: '24" Irodai Monitor', kategoria: 'Monitor', ar: 44990, akcio: 0, keszlet: 0, ertekeles: 4.0 },
  { id: 6, nev: '1TB NVMe SSD', kategoria: 'Tároló', ar: 29990, akcio: 25, keszlet: 8, ertekeles: 4.9 },
  { id: 7, nev: '2TB Külső HDD', kategoria: 'Tároló', ar: 26990, akcio: 0, keszlet: 2, ertekeles: 4.1 },
  { id: 8, nev: '64GB Pendrive', kategoria: 'Tároló', ar: 4990, akcio: 0, keszlet: 15, ertekeles: 3.8 },
];

export default function App() {
 
  const osszesDb = TERMEKEK.length;
  const akciosDb = TERMEKEK.filter(t => t.akcio > 0).length;
  const elfogyottDb = TERMEKEK.filter(t => t.keszlet === 0).length;

 
  const legolcsobb = TERMEKEK.reduce((min, aktualis) =>
    akciosAr(aktualis) < akciosAr(min) ? aktualis : min
  );

  const kategoriak = [...new Set(TERMEKEK.map(t => t.kategoria))].sort((a, b) =>
    a.localeCompare(b, 'hu')
  );

  return (
    <div>
      
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
        <p>
          {osszesDb} termék · {akciosDb} akciós · {elfogyottDb} elfogyott
        </p>
        <p>
          Legolcsóbb termék: <strong>{legolcsobb.nev}</strong> ({formazAr(akciosAr(legolcsobb))})
        </p>
      </div>


      {kategoriak.map(kat => {
        const kategoriaTermekei = TERMEKEK.filter(t => t.kategoria === kat);

        return (
          <Kategoria key={kat} nev={kat} db={kategoriaTermekei.length}>
            <div className="racs">
              {kategoriaTermekei.map(t => (
                <TermekKartya key={t.id} {...t} />
              ))}
            </div>
          </Kategoria>
        );
      })}
    </div>
  );
}
