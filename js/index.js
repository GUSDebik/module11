// элементы в DOM можно получить при помощи функции querySelector
const fruitsList = document.querySelector('.fruits__list'); // список карточек
const shuffleButton = document.querySelector('.shuffle__btn'); // кнопка перемешивания
const filterButton = document.querySelector('.filter__btn'); // кнопка фильтрации
const sortKindLabel = document.querySelector('.sort__kind'); // поле с названием сортировки
const sortTimeLabel = document.querySelector('.sort__time'); // поле с временем сортировки
const sortChangeButton = document.querySelector('.sort__change__btn'); // кнопка смены сортировки
const sortActionButton = document.querySelector('.sort__action__btn'); // кнопка сортировки
const kindInput = document.querySelector('.kind__input'); // поле с названием вида
const colorInput = document.querySelector('.color__input'); // поле с названием цвета
const weightInput = document.querySelector('.weight__input'); // поле с весом
const addActionButton = document.querySelector('.add__action__btn'); // кнопка добавления
const minweightInput = document.querySelector('.minweight__input');
const maxweightInput = document.querySelector('.maxweight__input');

// список фруктов в JSON формате
let fruitsJSON = `[
  {"kind": "Мангустин", "color": "фиолетовый", "weight": 13},
  {"kind": "Дуриан", "color": "зелёный", "weight": 35},
  {"kind": "Личи", "color": "розово-красный", "weight": 17},
  {"kind": "Карамбола", "color": "жёлтый", "weight": 28},
  {"kind": "Тамаринд", "color": "светло-коричневый", "weight": 22}
]`;

const colorMap = {
  "красный": "fruit_red",
  "розово-красный": "fruit_carmazin",
  "светло-коричневый": "fruit_lightbrown",
  "оранжевый": "fruit_orange",
  "жёлтый": "fruit_yellow",
  "зелёный": "fruit_green",
  "синий": "fruit_blue",
  "фиолетовый": "fruit_violet"
}

// преобразование JSON в объект JavaScript
let fruits = JSON.parse(fruitsJSON);

/*** ОТОБРАЖЕНИЕ ***/

// отрисовка карточек
const display = (arr = fruits) => {
  while (fruitsList.firstChild) {
    fruitsList.removeChild(fruitsList.firstChild);
  }

  arr.forEach((fruit, i) => {
    const li = document.createElement("li")
    const div = document.createElement("div");

    div.innerHTML = `
    <div>index: ${i}</div>
    <div>kind: ${fruit.kind}</div>
    <div>color: ${fruit.color}</div>
    <div>weight: ${fruit.weight}</div>`;

    li.classList.add('fruit__item');
    div.classList.add('fruit__info');

    const colorClass = colorMap[fruit.color];
    if (colorClass)
      li.classList.add(colorClass);

    li.appendChild(div);
    fruitsList.appendChild(li);
  });

  if (arr.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Ничего не найдено";
    fruitsList.appendChild(li);
  }
};

display();

/*** ПЕРЕМЕШИВАНИЕ ***/

const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const shuffleFruits = () => {
  let result = [];

  while (fruits.length > 0) {
    let rand = getRandomInt(0, fruits.length - 1);
    result.push(fruits[rand]);
    fruits.splice(rand, 1);
  }
  if (result === fruits) {
    alert("Порядок фруктов не изменился");
  }
  fruits = result;
};

shuffleButton.addEventListener('click', () => {
  shuffleFruits();
  display();
});

/*** ФИЛЬТРАЦИЯ ***/
let filtered = [];
// фильтрация массива
const filterFruits = () => {
  const max = Number(maxweightInput.value);
  const min = Number(minweightInput.value);

  return fruits.filter((item) =>
      (Number(item.weight) >= min) && (Number(item.weight) <= max)
  );
};

filterButton.addEventListener('click', () => {
  filtered = filterFruits();
  display(filtered);
});

/*** СОРТИРОВКА ***/

let sortKind = 'quickSort'; // инициализация состояния вида сортировки
let sortTime = '-'; // инициализация состояния времени сортировки

const comparationColor = (a, b) => {
  // TODO: допишите функцию сравнения двух элементов по цвету
  const priority = [
      "красный",
      "розово-красный",
      "светло-коричневый",
      "оранжевый",
      "жёлтый",
      "зелёный",
      "синий",
      "фиолетовый"
  ];
  const priority1 = priority.indexOf(a.color);
  const priority2 = priority.indexOf(b.color);
  return priority1 > priority2;
};

const sortAPI = {
  bubbleSort(arr, comparation) {
    // TODO: допишите функцию сортировки пузырьком
    const n = arr.length;
    for (let i = 0; i < n-1; i++) {
      for (let j = 0; j < n-1-i; j++) {
        if (comparation(arr[j], arr[j+1])) {
          let temp = arr[j+1];
          arr[j+1] = arr[j];
          arr[j] = temp;
        }
      }
    }
  },

  quickSort(arr, comparation, left, right) {
    // TODO: допишите функцию быстрой сортировки

    const swap = (arr, firstIndex, secondIndex) => {
      const temp = arr[firstIndex];
      arr[firstIndex] = arr[secondIndex];
      arr[secondIndex] = temp;
    };

    const partition = (arr, left, right) => {
      let pivot = arr[Math.floor((right + left) / 2)],
          i = left,
          j = right;
      while (i <= j) {
        while (comparationColor(pivot, arr[i])) {
          i++;
        }
        while (comparationColor(arr[j], pivot)) {
          j--;
        }
        if (i <= j) {
          swap(arr, i, j);
          i++;
          j--;
        }
      }
      return i;
    };

    let index;
    if (arr.length > 1) {
      left = typeof left != "number" ? 0 : left;
      right = typeof right != "number" ? arr.length - 1 : right;
      index = partition(arr, left, right);
      if (left < index - 1) {
        sortAPI.quickSort(arr, comparation, left, index - 1);
      }
      if (index < right) {
        sortAPI.quickSort(arr, comparation, index, right);
      }
    }
    return arr;
  },

  // выполняет сортировку и производит замер времени
  startSort(sort, arr, comparation) {
    const start = new Date().getTime();
    sort(arr, comparation);
    const end = new Date().getTime();
    sortTime = `${end - start} ms`;
  },
};

// инициализация полей
sortKindLabel.textContent = sortKind;
sortTimeLabel.textContent = sortTime;

sortChangeButton.addEventListener('click', () => {
  // TODO: переключать значение sortKind между 'bubbleSort' / 'quickSort'
  if (sortKind === 'quickSort') {
    sortKind = 'bubbleSort';
    sortKindLabel.textContent = sortKind;
  }
  else if (sortKind === 'bubbleSort') {
    sortKind = 'quickSort';
    sortKindLabel.textContent = sortKind;
  }
});

sortActionButton.addEventListener('click', () => {
  // TODO: вывести в sortTimeLabel значение 'sorting...'
  sortTimeLabel.textContent = "sorting...";
  const sort = sortAPI[sortKind];
  sortAPI.startSort(sort, fruits, comparationColor);
  display();
  // TODO: вывести в sortTimeLabel значение sortTime
  sortTimeLabel.textContent = sortTime;
});

/*** ДОБАВИТЬ ФРУКТ ***/

addActionButton.addEventListener('click', () => {
  // TODO: создание и добавление нового фрукта в массив fruits
  // необходимые значения берем из kindInput, colorInput, weightInput
  let newKind = kindInput.value;
  let newColor = colorInput.value;
  let newWeight = weightInput.value;

  if (newKind == "") {
    alert("Поле Kind - пустое");
  }
  else if (newColor == "") {
    alert("Поле Color - пустое");
  }
  else if (newWeight == "") {
    alert("Поле Weight - пустое");
  }
  else {
    fruits.push({
      kind: newKind,
      color: newColor,
      weight: newWeight
    });

    display();
  }
});
