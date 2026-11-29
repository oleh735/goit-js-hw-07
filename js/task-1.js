const list = document.querySelector('ul#categories');

const listItems = list.querySelectorAll('li.item');

console.log(`Number of categories: ${listItems.length}`);

for (const category of listItems) {
  const categoryTitle = category.querySelector('h2');
  const categoryItems = category.querySelectorAll('li');
  console.log(`Category: ${categoryTitle.textContent}`);
  console.log(`Elements: ${categoryItems.length}`);
}

// console.log(listItems);
