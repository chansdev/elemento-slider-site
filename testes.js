const sliders = document.querySelectorAll(".nota");

function setInputBg(input) {
  if (!nota) {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const val = ((Number(input.value) - min) / (max - min)) * 100;
    input.style.background = `linear-gradient(to right, #320000 ${val}%, white ${val}%)`;
  } else {
    input.value = +nota;
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const val = ((Number(input.value) - min) / (max - min)) * 100;
    input.style.background = `linear-gradient(to right, #320000 ${val}%, white ${val}%)`;
  }
}

sliders.forEach((slider) => {
  setInputBg(slider);

  slider.addEventListener("input", () => {
    setInputBg(slider);
  });
});

const btsMenos = document.querySelectorAll(".bt-");
const btsMais = document.querySelectorAll(".btPlus");

btsMenos.forEach((bt, index) => {
  bt.addEventListener("click", () => {
    sliders[index].value = +sliders[index].value - 1;
    setInputBg(sliders[index]);
  });
});

btsMais.forEach((bt, index) => {
  bt.addEventListener("click", () => {
    sliders[index].value = +sliders[index].value + 1;
    setInputBg(sliders[index]);
  });
});
