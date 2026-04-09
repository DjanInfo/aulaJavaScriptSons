const isEven = (index) => index % 2 == 0;

const createButtonElement = (id, name, index) => {
  const buttonElement = document.createElement("button");

  buttonElement.classList.add(
    "button",
    isEven(index) ? "is-link" : "is-dark",
    "is-large",
  );

  buttonElement.textContent = name;
  buttonElement.onclick = () => playAudio(id);

  return buttonElement;
};

const addPressEvent = (buttonElement, keyName, audioElementId) => {
  document.addEventListener("keydown", (e) => {
    const keyWasPressed = e.key.toLocaleLowerCase() == keyName.toLocaleLowerCase();
    if (!keyWasPressed) return;

    playAudio(audioElementId);
    buttonElement.classList.add("is-active");
  });
};

const addReleaseEvent = (buttonElement, keyName) => {
  document.addEventListener("keyup", (e) => {
    const keyWasReleased = e.key.toLowerCase() == keyName.toLocaleLowerCase();
    if (!keyWasReleased) return;

    buttonElement.classList.remove("is-active");
  });
};

const createAudioElement = (id, filename) => {
  const audioElement = document.createElement("audio");

  audioElement.id = id;
  audioElement.src = `./assets/sounds/${filename}`;

  return audioElement;
};

const playAudio = (audioElementId) => {
  const audioElement = document.getElementById(audioElementId);
  if (!audioElement) return;

  audioElement.currentTime = 0;
  audioElement.play();
};

const renderKeys = (parentElement, keys) => {
  if (!parentElement || !keys) return;

  for (let i = 0; i < keys.length; i++) {
    const { id, name, filename } = keys[i];

    const childElement = document.createElement("div");
    childElement.classList.add("column");

    const buttonElement = createButtonElement(id, name, i);
    addPressEvent(buttonElement, name, id);
    addReleaseEvent(buttonElement, name);
    childElement.appendChild(buttonElement);

    const audioElement = createAudioElement(id, filename);
    childElement.appendChild(audioElement);

    parentElement.appendChild(childElement);
  }
};

const columnsElement = document.querySelector(".columns");
const keys = [
  { id: "key-a", name: "A", filename: "key-a.wav" },
  { id: "key-b", name: "B", filename: "key-c.wav" },
  { id: "key-d", name: "D", filename: "key-d.wav" },
  { id: "key-e", name: "E", filename: "key-e.wav" },
  { id: "key-q", name: "Q", filename: "key-q.wav" },
  { id: "key-s", name: "S", filename: "key-s.wav" },
  { id: "key-w", name: "W", filename: "key-w.wav" },
  { id: "key-x", name: "X", filename: "key-x.wav" },
  { id: "key-z", name: "Z", filename: "key-z.wav" },
];

document.addEventListener("DOMContentLoaded", renderKeys(columnsElement, keys));
