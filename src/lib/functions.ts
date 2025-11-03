export const getRandomTailwindColor = () => {
  const colorNames = ["zinc", "red", "green", "blue", "purple"];
  const colorShades = [300, 400, 600, 700];
  const colorContrast = [950, 50];

  const name = colorNames[Math.floor(Math.random() * colorNames.length)];
  const shade = colorShades[Math.floor(Math.random() * colorShades.length)];
  let contrast;
  if (shade === 300 || shade === 400) {
    contrast = colorContrast[0];
  } else {
    contrast = colorContrast[1];
  }

  return {
    name,
    shade,
    contrast,
  };
};
