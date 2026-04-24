import { useState } from 'react'
import Packliste, { type Reiseart } from './packliste'

const reisearten: Reiseart[] = ['Strand', 'Wandern', 'Sightseeing']

function Formular() {
    const [reiseziel, setReiseziel] = useState('')
    const [tage, setTage] = useState(Number)
    const [reiseart, setReiseart] = useState<Reiseart>('Sightseeing')
    const [packlisteAnzeigen, setPacklisteAnzeigen] = useState(false)
    const [vorname, setVorname] = useState('')
    const [name, setNachname] = useState('')

    const zusammenfassungVorhanden = reiseziel.trim() !== '' && tage > 0

    return (
        <section className="reiseplaner">
            <div className="reiseplaner__intro">
                <h1>Plane deine nächste Reise</h1>
            </div>

            <div className="reiseplaner__panel">
                <form
                    className="reiseformular"
                    onSubmit={(event) => {
                        event.preventDefault()
                        setPacklisteAnzeigen(true)
                    }}
                >
                    <label className='reiseformular__feld'>
                        <span>Vorname</span>
                        <input
                            id="vorname"
                            type='text'
                            value={vorname}
                            required
                            placeholder='z.B. Franz'
                            onChange={(event) => setVorname(event.target.value)} />
                    </label>

                    <label className='reiseformular__feld'>
                        <span>Nachname</span>
                        <input
                            id="nachname"
                            type='text'
                            value={name}
                            required
                            placeholder='z.B. Meier'
                            onChange={(event) => setNachname(event.target.value)} />
                    </label>
                    <label className="reiseformular__feld" htmlFor="reiseziel">
                        <span>Reiseziel</span>
                        <input
                            id="reiseziel"
                            type="text"
                            required
                            placeholder="z.B. Tokyo"
                            value={reiseziel}
                            onChange={(event) => setReiseziel(event.target.value)}
                        />
                    </label>

                    <label className="reiseformular__feld" htmlFor="tage">
                        <span>Anzahl Tage</span>
                        <input
                            id="tage"
                            type="number"
                            required
                            min={1}
                            placeholder="z.B. 5"
                            value={tage}
                            onChange={(event) => setTage(Number(event.target.value))}
                        />
                    </label>

                    <label className="reiseformular__feld" htmlFor="reiseart">
                        <span>Was planst du?</span>
                        <select
                            id="reiseart"
                            value={reiseart}
                            onChange={(event) => setReiseart(event.target.value as Reiseart)}
                        >
                            {reisearten.map((eintrag) => (
                                <option key={eintrag} value={eintrag}>
                                    {eintrag}
                                </option>
                            ))}
                        </select>
                    </label>

                    <button className="reiseformular__button" type="submit">
                        Packliste anzeigen
                    </button>
                </form>

            </div>

            {packlisteAnzeigen && zusammenfassungVorhanden ? (
                <Packliste reiseart={reiseart} tage={tage} />
            ) : null}
        </section>
    )
}

export default Formular
