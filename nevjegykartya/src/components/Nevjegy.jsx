function Nevjegy({ nev, osztaly, kor, email, bemutatkozas }) {


  return (
    <div>
      <div style={{ width: 80, 
      height: 80,
       borderRadius: '50%', 
      display: 'grid', 
      placeItems: 'center',
      background: "blue",
      color: "white"
    }}
      >
        {nev.split(' ').map(r => r[0]).join('')}
      </div>
      <h2>{nev}</h2>
      <p>{osztaly} · {kor} éves</p>
      <p>{bemutatkozas}</p>
      <a href={`mailto:${email}`}>{email}</a>
    </div>
  );
}

export default Nevjegy;
