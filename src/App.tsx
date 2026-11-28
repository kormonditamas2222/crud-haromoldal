import { useEffect, useState } from 'react'
import './App.css'
import type { Konyv } from './types/Konyv';
import { KonyvRow } from './components/KonyvRow';
import { handleFelvetel } from './utils/utils';


function App() {
  const [oldalAllapot, setOldal] = useState("Felhasználó");
  const [konyvek, setKonyvek] = useState<Konyv[]>([]);
  const [trigger, setTrigger] = useState(false);
  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("http://localhost:3000/konyvek");
        if (!response.ok) {
          throw new Error("Hiba az adatbetöltéskor")
        }
        const data = await response.json() as Konyv[];
        setKonyvek(data)
      }
      catch (error) {
        if (error instanceof Error) {
          console.error(error.message)
        }
      }
    }
    load()
  }, [trigger])
  return (
    <>
      <div className="container">
        <header>
          <h1>Könyváruház</h1>
          <nav>
            <div className="row">
              <div className="col-sm-4">
                <button className='btn btn-primary w-100' onClick={() => setOldal("Felhasználó")}>Felhasználó oldal</button>
              </div>
              <div className="col-sm-4">
                <button className='btn btn-primary w-100' onClick={() => setOldal("Moderátor")}>Moderátor oldal</button>
              </div>
              <div className="col-sm-4">
                <button className='btn btn-primary w-100' onClick={() => setOldal("Admin")}>Admin oldal</button>
              </div>
            </div>
          </nav>
        </header>
        <main>
          {oldalAllapot == "Felhasználó" ?
            <>
              <h2>Könyveink listája</h2>
              <table className="table table-hover table-bordered">
                <thead>
                  <tr>
                    <th>Cím</th>
                    <th>Oldalak száma</th>
                    <th>Kiadás dátuma</th>
                    <th>Készleten van</th>
                    <th>Szerző</th>
                    <th>Műfaj</th>
                  </tr>
                </thead>
                <tbody>
                  {konyvek.map(konyv => (
                    <KonyvRow key={konyv.id} konyv={konyv} oldal={oldalAllapot} setTrigger={setTrigger}/>
                  ))}
                </tbody>
              </table>
            </>
            : oldalAllapot == "Moderátor" ?
              <>
                <h2>Könyveink listája</h2>
                <table className="table table-hover table-bordered">
                  <thead>
                    <tr>
                      <th>Cím</th>
                      <th>Oldalak száma</th>
                      <th>Kiadás dátuma</th>
                      <th>Készleten van</th>
                      <th>Szerző</th>
                      <th>Műfaj</th>
                      <th>Műveletek</th>
                    </tr>
                  </thead>
                  <tbody>
                    {konyvek.map(konyv => (
                      <KonyvRow key={konyv.id} konyv={konyv} oldal={oldalAllapot} setTrigger={setTrigger}/>
                    ))}
                  </tbody>
                </table>
              </>
              : 
              <>
                <h2>Könyveink listája</h2>
                <table className="table table-hover table-bordered">
                  <thead>
                    <tr>
                      <th>Cím</th>
                      <th>Oldalak száma</th>
                      <th>Kiadás dátuma</th>
                      <th>Készleten van</th>
                      <th>Szerző</th>
                      <th>Műfaj</th>
                      <th>Műveletek</th>
                    </tr>
                  </thead>
                  <tbody>
                    {konyvek.map(konyv => (
                      <KonyvRow key={konyv.id} konyv={konyv} oldal={oldalAllapot} setTrigger={setTrigger}/>
                    ))}
                  </tbody>
                </table>
                <h2>Új könyv felvétele</h2>
                <form action={(formData) => handleFelvetel(formData, setTrigger)}>
                    <label htmlFor="cim" className="form-label">Cím</label>
                    <input type="text" className='form-control' name="cim"/>
                    <label htmlFor="ar" className="form-label">Ár</label>
                    <input type="number" className='form-control' name="ar" min={2000}/>
                    <label htmlFor="kiadas_datuma" className="form-label">Kiadás dátuma</label>
                    <input type="datetime-local" className='form-control' name="kiadas_datuma"/>
                    <label htmlFor="keszleten" className='form-label'>Készleten van?</label>
                    <div className="form-check">
                      <input type="radio" className='form-check-input' value="igen" name="keszleten" />
                      <label htmlFor="keszleten" className='form-check-label'>Igen</label>
                    </div>
                    <div className="form-check">
                      <input type="radio" className='form-check-input' value="nem" name="keszleten" />
                      <label htmlFor="keszleten" className='form-check-label'>Nem</label>
                    </div>
                    <label htmlFor="szerzo" className="form-label">Szerző</label>
                    <input type="text" className='form-control' name="szerzo"/>
                    <label htmlFor="mufaj" className="form-label">Műfaj</label>
                    <input type="text" className='form-control' name="mufaj"/>
                    <button type="submit" className='btn btn-primary mt-2'>Felvétel</button>
                </form>
              </>}
        </main>
      </div>
    </>
  )
}

export default App
