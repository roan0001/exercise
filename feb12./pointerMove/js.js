// OPGAVE
// Lav en html side der detekterer musens X-position og
// opdaterer en CSS custom property der styrer lightness i en HSL color.
// Ekstra: Opdater fx Saturation, HSL, med musens Y-position
//Hints:
// "mousemove"
// window.innerWidth
// style.setProperty
// clientX
// procentregning: delen/detHele * 100

document.addEventListener("mousemove", (e) => {
  const { innerWidth, innerHeight } = window;
  const x = e.clientX;
  const y = e.clientY;
  // x og y aksen for hvor musen bevæger sig rundt

  //det er så rød, blå og grøn i rgb den skifter imellem.
  //jeg gerne vil have hvid og sort rundt om grøn i stedet. aka 0 og 225
  const white = Math.round((x / innerWidth) * 100);
  const green = Math.round((y / innerHeight) * 100);
  const black = Math.round(Math.random() * 100);
  //jeg har ændret const og har sat tal til 100 som opgaven beskrev.

  // og her bliver selve baggrunden aktiveret
  document.body.style.backgroundColor = `rgb(${0}, ${green}, ${255})`;
});

//jeg fatter ikke hvorfor den er blå...
