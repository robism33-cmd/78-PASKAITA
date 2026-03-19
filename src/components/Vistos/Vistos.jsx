import { useState } from "react";

function Vistos() {
  const dienosUzsakymai = 20;
  const [padetiKiausiniai, setPadetiKiausiniai] = useState("");

  function tikrintiUzsakyma() {
    const kiekis = Number(padetiKiausiniai);

    if (!kiekis && kiekis !== 0) {
      return "Įveskite, kiek kiaušinių šiandien padėjo vištos.";
    }

    if (kiekis === dienosUzsakymai) {
      return "Ūkis tiksliai įvykdė šios dienos užsakymą.";
    }

    if (kiekis > dienosUzsakymai) {
      return `Viskas gerai, užsakymas įvykdytas. Perteklius: ${
        kiekis - dienosUzsakymai
      } vnt.`;
    }

    return `Ūkis nespėja įvykdyti užsakymo. Trūksta: ${
      dienosUzsakymai - kiekis
    } vnt.`;
  }

  return (
    <div>
      <h2>Vistos</h2>

      <p>Dienos užsakymas: {dienosUzsakymai} kiaušinių</p>

      <input
        type="number"
        placeholder="Įveskite padėtų kiaušinių kiekį"
        value={padetiKiausiniai}
        onChange={(e) => setPadetiKiausiniai(e.target.value)}
      />

      <p>{tikrintiUzsakyma()}</p>
    </div>
  );
}

export default Vistos;
