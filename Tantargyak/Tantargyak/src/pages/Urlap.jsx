import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const BASE_URL = 'http://localhost:3000/tantargyak';

export default function Urlap() {
  const [KeresettAzonosito, setKeresettAzonosito] = useState("3L-i-t7NoI8");
  const [formData, setFormData] = useState({
    id: '',
    tantargy: '',
    tanar: ''
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`${BASE_URL}/${KeresettAzonosito}`);

        if (!response.ok) {
          throw new Error('Nem sikerült lekérni az adatokat!');
        }

        const data = await response.json();

        setFormData({
          id: data.id,
          tantargy: data.tantargy,
          tanar: data.tanar
        });
      } catch (error) {
        console.error('Lekérdezési hiba:', error);
      }
    }

    fetchData();
  }, [KeresettAzonosito]);

  async function kuldes(e) {
    e.preventDefault();
    console.log(formData);
    await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        tantargy: formData.tantargy,
        tanar: formData.tanar
      })
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Sikeres rögzítés:', data);
      })
      .catch((error) => {
        console.error('Hiba a rögzítés során:', error);
      });
  }

  async function torles(e) {
    e.preventDefault();
    console.log(formData);
    await fetch(`${BASE_URL}/${formData.id}`, {
      method: 'DELETE'
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Nem sikerült törölni az adatokat!');
        }
        console.log('Sikeres törlés');
        setFormData({ id: '', tantargy: '', tanar: '' }); // Törlés után kiürítjük a mezőket
      })
      .catch((error) => {
        console.error('Hiba a törlés során:', error);
      });
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value
    }));
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-7 col-md-9">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white py-3">
              <h1 className="h4 mb-0 text-center">Új tantárgy rögzítése</h1>
            </div>

            <div className="card-body p-4">
              <form action="#" method="post" onSubmit={kuldes} noValidate>
                <div className="mb-3">
                  <label htmlFor="id" className="form-label fw-semibold">
                    Azonosító <span className="text-danger">*</span>
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="id"
                    name="id"
                    min="1"
                    max="999"
                    placeholder="pl. 2"
                    value={formData.id}
                    required
                    onChange={handleChange}
                  />
                  <div className="form-text">
                    Egyedi pozitív egész szám (1–999).
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="tantargy" className="form-label fw-semibold">
                    Tantárgy neve <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="tantargy"
                    name="tantargy"
                    maxLength="60"
                    placeholder="pl. Matematika"
                    value={formData.tantargy}
                    required
                    onChange={handleChange}
                  />
                  <div className="form-text">Legfeljebb 60 karakter.</div>
                </div>

                <div className="mb-4">
                  <label htmlFor="tanar" className="form-label fw-semibold">
                    Tanár neve <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="tanar"
                    name="tanar"
                    maxLength="80"
                    placeholder="pl. Kovács István"
                    value={formData.tanar}
                    required
                    onChange={handleChange}
                  />
                  <div className="form-text">Legfeljebb 80 karakter.</div>
                </div>

                <div className="d-flex gap-2 justify-content-end">
                  <button
                    type="reset"
                    className="btn btn-outline-secondary"
                    onClick={() => setFormData({ id: '', tantargy: '', tanar: '' })}
                  >
                    Mégse
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Rögzítés
                  </button>
                  <button type="button" className="btn btn-danger" onClick={torles}>
                    Törlés
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
