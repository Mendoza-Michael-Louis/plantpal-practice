console.log("PlantPal is growing!");

const plants = ["🌱 Monstera", "🪴 Snake Plant", "🌿 Pothos`"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
];

/**
The fix I made is that the logical was it was printing the plants with moisture 
ABOVE 30 (p.moisture > 30) so I just changed the greater than sign to less than
**/

function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));