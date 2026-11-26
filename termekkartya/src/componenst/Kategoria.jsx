export default function Kategoria({ nev, db, children }) {
  return (
    <section>
      <h2>
        {nev} ({db})
      </h2>
      {children}
    </section>
  );
}
