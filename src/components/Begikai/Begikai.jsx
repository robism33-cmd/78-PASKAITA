import { useState } from "react";

function Begikai() {
  const [begikas1, setBegikas1] = useState("");
  const [begikas2, setBegikas2] = useState("");

  function rastiGreitesni() {
    const laikas1 = Number(begikas1);
    const laikas2 = Number(begikas2);

    if (!laikas1 || !laikas2) {
      return "Įveskite abiejų bėgikų laikus.";
    }

    if (laikas1 === laikas2) {
      return "Abu bėgikai bėgo vienodu greičiu.";
    }

    if (laikas1 < laikas2) {
      return `Greitesnis buvo 1 bėgikas, jis buvo greitesnis per ${(
        laikas2 - laikas1
      ).toFixed(2)} sek.`;
    }

    return `Greitesnis buvo 2 bėgikas, jis buvo greitesnis per ${(
      laikas1 - laikas2
    ).toFixed(2)} sek.`;
  }

  return (
    <div>
      <h2>Bėgikai</h2>

      <input
        type="number"
        placeholder="1 bėgiko laikas"
        value={begikas1}
        onChange={(e) => setBegikas1(e.target.value)}
      />

      <input
        type="number"
        placeholder="2 bėgiko laikas"
        value={begikas2}
        onChange={(e) => setBegikas2(e.target.value)}
      />

      <p>{rastiGreitesni()}</p>
    </div>
  );
}

export default Begikai;
