// products.js
const allProducts = [
    {
        id: "divan-komfort",
        name: "Диван \"Комфорт\"",
        category: "Вітальні",
        price: 12999,
        image: "диванкомфорт.png",
        url: "dyvan-komfort.html",
        description: "Кутовий диван з механізмом єврокнижка, м'яка мікрофібра"
    },
    {
        id: "krislo-relaks",
        name: "Крісло \"Релакс\"",
        category: "Вітальні",
        price: 5999,
        image: "кріслорелакс.jpg",
        url: "krislo-relax.html",
        description: "Зручне крісло з підголівником"
    },
    {
        id: "dyvan-erika",
        name: "Диван \"Еріка\"",
        category: "Вітальні",
        price: 59980,
        image: "диванеріка.webp",
        url: "dyvan-erika.html",
        description: "Диван-ліжко"
    },
    {
        id: "stelaz",
        name: "Стелаж \"LOFT\"",
        category: "Вітальні",
        price: 9400,
        image: "стелаж.jpeg",
        url: "stelaz.html",
        description: "Відкритий стелаж-етажерка у вітальню для книг"
    },
    {
        id: "tv-tumba",
        name: "Тумба \"ТВ\"",
        category: "Вітальні",
        price: 2999,
        image: "твтумба.webp",
        url: "tv-tumba.html",
        description: "Тумба під ТБ VAYS"
    },
    {
        id: "stolik",
        name: "Столик \"журнальний\"",
        category: "Вітальні",
        price: 2990,
        image: "столикжурнальний.jpeg",
        url: "stolik.html",
        description: "Журнальний столик QUADRO"
    },
    {
        id: "stolik",
        name: "Комод \"сучасний\"",
        category: "Спальні",
        price: 7499,
        image: "комодсучасний.jpeg",
        url: "komod-sychasny.html",
        description: "Комод Cучасний"
    },
    {
        id: "lizhko-son",
        name: "Ліжко \"Сон\"",
        category: "Спальні",
        price: 15499,
        image: "ліжкосон.jpg",
        url: "lizhko-son.html",
        description: "Двоспальне ліжко з ортопедичним матрацом"
    },
    {
        id: "shafa-kype",
        name: "Шафа \"Купе\"",
        category: "Спальні",
        price: 18999,
        image: "шафакупе.jpg",
        url: "shafa-kype.html",
        description: "Шафа-купе"
    },
    {
        id: "tumba",
        name: "Тумба \"приліжкова\"",
        category: "Спальні",
        price: 1100,
        image: "тумба.webp",
        url: "tumba.html",
        description: "Тумба приліжкова"
    },
    {
        id: "matras",
        name: "Матрас \"ортопедичний\"",
        category: "Спальні",
        price: 6812,
        image: "матрац.webp",
        url: "matras.html",
        description: "Матрац Smart Mattresses Dual"
    },
    {
        id: "stil obidni",
        name: "Стіл \"обідній\"",
        category: "Кухні",
        price: 7900,
        image: "стілобідній.png",
        url: "stil-obidni.html",
        description: "Стіл обідній на металевих ніжках"
    },
    {
        id: "stilec-modern",
        name: "Стілець \"Модерн\"",
        category: "Кухні",
        price: 2499,
        image: "стілецьмодерн.webp",
        url: "stilec-modern.html",
        description: "М'який стілець на металевому каркасі"
    },
    {
        id: "kuhnya-loft",
        name: "Кухонний гарнітур \"Лофт\"",
        category: "Кухні",
        price: 45999,
        image: "кухнялофт.jpg",
        url: "kuhnya-loft.html",
        description: "Сучасна кухня з масиву дерева"
    },
    {
        id: "gotova-kuhnia",
        name: "Кухоня \"Лорі Люкс\"",
        category: "Кухні",
        price: 86872,
        image: "готовакухня.jpeg",
        url: "gotova-kuhnia.html",
        description: "Готова кухня"
    },
    {
        id: "kuhony-kyt",
        name: "Кухонний \"куточок\"",
        category: "Кухні",
        price: 6023,
        image: "кухоннийкут.webp",
        url: "kuhony-kyt.html",
        description: "М'який куточок з ящиком для зберігання"
    },
    {
        id: "bar-stilec",
        name: "Барний \"стілець\"",
        category: "Кухні",
        price: 2190,
        image: "стілецьбар.jpeg",
        url: "bar-stilec.html",
        description: "Регульований по висоті з підніжкою"
    },
    {
        id: "pcstil",
        name: "Стіл \"комп'ютерний\"",
        category: "Офісні",
        price: 4299,
        image: "пкстіл.webp",
        url: "pcstil.html",
        description: "Дерев'яний стіл на металевих ніжках"
    },
    {
        id: "krislo-ofis",
        name: "Крісло \"Офіс\"",
        category: "Офісні",
        price: 3000,
        image: "кріслоофіс.jpeg",
        url: "krislo-ofis.html",
        description: "Крісло для офісу"
    },
    {
        id: "doc-shafa",
        name: "Шафа для документів",
        category: "Офісні",
        price: 7499,
        image: "докшафа.webp",
        url: "doc-shafa.html",
        description: "Металева шафа з замком"
    },
    {
        id: "narada-stil",
        name: "Стіл для нарад",
        category: "Офісні",
        price: 12999,
        image: "нарадастіл.webp",
        url: "narada-stil.html",
        description: "Великий стіл для конференцій"
    },
    {
        id: "polucia",
        name: "Настінна полиця",
        category: "Офісні",
        price: 1536,
        image: "полиця.webp",
        url: "polucia.html",
        description: "Для книг,та папок"
    },
    // Додати сюди всі свої товари...
];

window.allProducts = allProducts;   // робимо доступним глобально