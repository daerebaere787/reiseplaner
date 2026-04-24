export type Reiseart = 'Strand' | 'Wandern' | 'Sightseeing'

type PacklistenEintrag = {
  name: string
  menge: number
}

type PacklisteProps = {
  reiseart: Reiseart
  tage: number
}

function erstellePackliste(reiseart: Reiseart, tage: number): PacklistenEintrag[] {

  const eintraege: PacklistenEintrag[] = [
    { name: 'Oberteile', menge: tage },
    { name: 'Unterwäsche', menge: tage },
    { name: 'Socken', menge: tage },
    { name: 'Hosen', menge: Math.max(1, Math.ceil(tage / 3)) },
    { name: 'Ladegerät', menge: 1 },
  ]

  if (reiseart === 'Strand') {
    eintraege.push({ name: 'Badesachen', menge: Math.max(1, Math.ceil(tage / 2)) })
    eintraege.push({ name: 'Sonnencreme', menge: 1 })
    eintraege.push({ name: 'Strandtuch', menge: 1 })
    eintraege.push({ name: 'Flip-Flops', menge: 1 })
  }

  if (reiseart === 'Wandern') {
    eintraege.push({ name: 'Wandershirts', menge: Math.max(2, Math.ceil(tage / 2)) })
    eintraege.push({ name: 'Wanderschuhe', menge: 1 })
    eintraege.push({ name: 'Regenjacke', menge: 1 })
    eintraege.push({ name: 'Trinkflasche', menge: 1 })
    eintraege.push({ name: 'Tagesrucksack', menge: 1 })
  }

  if (reiseart === 'Sightseeing') {
    eintraege.push({ name: 'Bequeme Schuhe', menge: 1 })
    eintraege.push({ name: 'Leichte Jacke', menge: 1 })
    eintraege.push({ name: 'Kleiner Rucksack', menge: 1 })
    eintraege.push({ name: 'Powerbank', menge: 1 })
    eintraege.push({ name: 'Trinkflasche', menge: 1 })
  }

  return eintraege
}

function Packliste({ reiseart, tage }: PacklisteProps) {
  const packliste = erstellePackliste(reiseart, tage)

  return (
    <section className="packliste">
      <p className="reisevorschau__label">Packliste</p>
      <h2>
        Deine Packliste für {tage} Tage {reiseart}
      </h2>
      <ul className="packliste__liste">
        {packliste.map((eintrag) => (
            
          <li className="packliste__eintrag">
            <span>{eintrag.name}</span>
            <input type="checkbox" name="" id="checkboxid" />
            <strong>{eintrag.menge}x</strong>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Packliste
