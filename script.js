// util functions
const list = (arrLike) => Array.from(arrLike);
const first = (selector) => document.querySelector(selector);
const all = (selector) => list(document.querySelectorAll(selector));

const child = (el, index = 0) => list(el.children)[index];

const text = (el, value = null) => {
  if (value === null) {
    return el && el.textContent;
  }
  el.textContent = value;
};

const html = (el, value = null) => {
  if (value === null) {
    return el && el.innerHTML;
  }
  el.innerHTML = value;
};

const on = (el, eventType) => (fn) => el.addEventListener(eventType, fn);

const classes = (el, classObject = null) => {
  const list = el.classList;
  if (classObject === null) {
    return {
      has: (className) => list.contains(className),
      add: (className) => list.add(className),
      rm: (className) => list.remove(className),
      toggle: (className, flag) => (list.toggle(className, flag), list),
    };
  }

  Object.keys(classObject).forEach((key) => {
    list.toggle(key, classObject[key]);
  });
};

const playerPos = {
  x: 1,
  y: 1,
};
