const socket = io();

function getRandomColor() {
  const rgb = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
  ];
  let color = "#";
  for (let i = 0; i < 6; i++) {
    let x = Math.floor(Math.random() * 16);
    color += rgb[x];
  }
  return color;
}

document.getElementById("lightBtn").addEventListener("click", () => {
  socket.emit("changeColor", "#ffffff");
});

document.getElementById("darkBtn").addEventListener("click", () => {
  socket.emit("changeColor", "#333333");
});

document.getElementById("randomBtn").addEventListener("click", () => {
  const randomColor = getRandomColor();
  socket.emit("changeColor", randomColor);
});

socket.on("updateColor", (color) => {
  document.body.style.backgroundColor = color;
});
