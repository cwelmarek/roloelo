const slotValues = ["+13 LP", "-40 LP", "+20 LP", "+18 LP", "-17 LP", "+9 LP", "-22 LP"];
const slotElements = ["slot1", "slot2", "slot3"].map(id => document.getElementById(id));

function createSlotContent(slot) {
  const inner = document.createElement("div");
  inner.classList.add("slot-inner");

  // Duplikujemy wartości aby animacja wyglądała na ciągłą
  for (let i = 0; i < 20; i++) {
    const value = slotValues[Math.floor(Math.random() * slotValues.length)];
    const val = document.createElement("div");
    val.classList.add("slot-value");

    // Ustal kolor na podstawie znaku
    if (value.startsWith("+")) {
      val.classList.add("lp-positive");
    } else if (value.startsWith("-")) {
      val.classList.add("lp-negative");
    }

    val.textContent = value;
    inner.appendChild(val);
  }

  slot.innerHTML = ""; // wyczyść
  slot.appendChild(inner);
  return inner;
}


function pullLever() {
  const slotHeight = 100; // musi być zgodne z CSS
  const spinItems = 20;   // ile elementów w każdym bębnie

  slotElements.forEach((slot, index) => {
    const inner = createSlotContent(slot);
    const totalItems = inner.children.length;

    // losujemy wynik końcowy z dostępnych wartości
    const finalValue = slotValues[Math.floor(Math.random() * slotValues.length)];

    // Wstawiamy wynik końcowy na końcu, by zatrzymać na nim slot
    const finalDiv = document.createElement("div");
    finalDiv.classList.add("slot-value");
    finalDiv.textContent = finalValue;

    if (finalValue.startsWith("+")) {
      finalDiv.classList.add("lp-positive");
    } else {
      finalDiv.classList.add("lp-negative");
    }

    inner.appendChild(finalDiv);

    const finalIndex = totalItems; // nowy element jest ostatni = index `totalItems`

    // Czas opóźnienia między slotami
    setTimeout(() => {
      inner.style.transition = "transform 1.2s ease-out";
      inner.style.transform = `translateY(-${finalIndex * slotHeight}px)`;
    }, index * 300);
  });
}

