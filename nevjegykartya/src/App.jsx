import Fejlec from './components/Fejlec';
import Nevjegy from './components/Nevjegy';
import Keszsegek from './components/Keszsegek';
import Lablec from './components/Lablec';

function App() {
  const nev = "Németh Benjamin";
  const osztaly = "13.C";
  const szuletesiEv = 2007;
  const email = "beni.dasdas26@gmail.com";
  const bemutatkozas = "Szoftverfejlesztő tanuló vagyok.";
  const keszsegek = ["HTML", "CSS", "JavaScript", "React", "Git"];

  const kor = new Date().getFullYear() - szuletesiEv;

  return (
    <div>
      <Fejlec />
      <div className="kartya">
        <Nevjegy 
          nev={nev} 
          osztaly={osztaly} 
          kor={kor} 
          email={email} 
          bemutatkozas={bemutatkozas} 
        />
        <Keszsegek lista={keszsegek} />
      </div>
      <Lablec nev={nev} />
    </div>
  );
}

export default App;
