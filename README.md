<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OSF-Інтернет-магазин меблів</title>

    <!-- Favicon -->
    <link rel="icon" type="image/png" sizes="32x32" href="favicon.png">
    <link rel="icon" type="image/png" sizes="16x16" href="favicon.png">
    <link rel="apple-touch-icon" sizes="180x180" href="favicon.png">
    <link rel="stylesheet" href="home.css">

    <!--Кошик і тд-->>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>
    <!-- Хедер -->
    <header class="header">
        <div class="container header-container">
            <div class="logo">
             <a href="home.html"><h1>OS<span>Furniture</span></h1></a>
            </div>
            <nav class="nav">
                <ul class="nav-list">
                    <li><a href="home.html">Головна</a></li>
                    <li><a href="#catalog">Каталог</a></li>
                    <li><a href="#about">Про нас</a></li>
                    <li><a href="#contacts">Контакти</a></li>
                </ul>
            </nav>
            <div class="header-icons">
                <a href="search.html"><i class="fas fa-search"></i></a>
                <a href="user.html"><i class="fas fa-user"></i></a>
                <a href="cart.html" class="cart-icon">
                <i class="fas fa-shopping-cart"></i></a>
            </div>
        </div>
    </header>

    <!-- Головний банер -->
    <section class="hero" id="home">
        <div class="container hero-container">
            <div class="hero-content">
                <h2>Створи затишок своєї мрії</h2>
                <p>Сучасні та стильні меблі для вашого дому за доступними цінами</p>
                <a href="#catalog" class="btn btn-primary">Переглянути каталог</a>
            </div>
        </div>
    </section>

    <!-- Категорії -->
    <section class="categories">
        <div class="container">
            <h2 class="section-title">Популярні категорії</h2>
            <div class="categories-grid">
                <a href="vitalni.html">
                <div class="category-card">
                    <img src="вітальні.jpg" alt="Вітальня">
                    <h3>Вітальні</h3>
                </div>
                </a>
                <a href="spalni.html">
                <div class="category-card">
                    <img src="спальні.jpg" alt="Спальня">
                    <h3>Спальні</h3>
                </div>
                </a>
                <a href="kuhni.html">
                <div class="category-card">
                    <img src="кухні.webp" alt="Кухня">
                    <h3>Кухні</h3>
                </div>
                </a>
                <a href="ofisni.html">
                <div class="category-card">
                    <img src="офісні.webp" alt="Офіс">
                    <h3>Офісні</h3>
                </div>
                </a>
            </div>
        </div>
    </section>

    <!-- Каталог товарів -->
    <section class="catalog" id="catalog">
        <div class="container">
            <h2 class="section-title">Популярні товари</h2>
            <div class="products-grid">
                <!-- Товар 1 -->
            <a href="dyvan-komfort.html">
                <div class="product-card">
                    <div class="product-badge">Хіт</div>
                    <img src="диванкомфорт.png" alt="Диван">
                    <h3>Диван "Комфорт"</h3>
                    <p class="product-description">М'який та зручний диван для вітальні</p>
                    <div class="product-price">12 999 грн</div>
                    <button class="btn btn-add">До кошика</button>
                </div>
            </a>
                <!-- Товар 2 -->
            <a href="lizhko-son.html">
                <div class="product-card">
                    <img src="ліжкосон.jpg" alt="Ліжко">
                    <h3>Ліжко "Сон"</h3>
                    <p class="product-description">Двоспальне ліжко з ортопедичним матрацом</p>
                    <div class="product-price">15 499 грн</div>
                    <button class="btn btn-add">До кошика</button>
                </div>
            </a>
                <!-- Товар 3 -->
            <a href="stil-obidni.html">
                <div class="product-card">
                    <div class="product-badge sale">Акція</div>
                    <img src="стілобідній.png" alt="Стіл">
                    <h3>Стіл обідній</h3>
                    <p class="product-description">Скляний стіл на металевих ніжках</p>
                    <div class="product-price">7 900 грн</div>
                    <button class="btn btn-add">До кошика</button>
                </div>
            </a>
                <!-- Товар 4 -->
            <a href="shafa-kype.html">
                <div class="product-card">
                    <img src="шафакупе.jpg" alt="Шафа">
                    <h3>Шафа-купе</h3>
                    <p class="product-description">Містка шафа з дзеркальними дверима</p>
                    <div class="product-price">18 999 грн</div>
                    <button class="btn btn-add">До кошика</button>
                </div>
            </a>
                <!-- Товар 5 -->
            <a href="krislo-relax.html">
                <div class="product-card">
                    <img src="кріслорелакс.jpg" alt="Крісло">
                    <h3>Крісло "Релакс"</h3>
                    <p class="product-description">Зручне крісло з підголівником</p>
                    <div class="product-price">5 999 грн</div>
                    <button class="btn btn-add">До кошика</button>
                </div>
            </a>
                <!-- Товар 6 -->
            <a href="komod-sychasny.html">
                <div class="product-card">
                    <div class="product-badge new">Новинка</div>
                    <img src="комодсучасний.jpeg" alt="Комод">
                    <h3>Комод "Сучасний"</h3>
                    <p class="product-description">Стильний комод для спальні</p>
                    <div class="product-price">7 499 грн</div>
                    <button class="btn btn-add">До кошика</button>
                </div>
            </a>
            </div>
        </div>
    </section>

    <!-- Про нас -->
    <section class="about" id="about">
        <div class="container about-container">
            <div class="about-content">
                <h2>Про наш магазин</h2>
                <p>MebliPlus - це сучасний інтернет-магазин меблів з широким асортиментом товарів для дому та офісу. Ми працюємо тільки з перевіреними виробниками та пропонуємо найкраще співвідношення ціни та якості.</p>
                <p>Наші переваги:</p>
                <ul class="about-list">
                    <li><i class="fas fa-check"></i> Безкоштовна доставка по Україні</li>
                    <li><i class="fas fa-check"></i> Гарантія на всі товари до 5 років</li>
                    <li><i class="fas fa-check"></i> Збірка меблів професіоналами</li>
                    <li><i class="fas fa-check"></i> Допомога у виборі</li>
                </ul>
            </div>
            <div class="about-image">
                <img src="фонпронас.webp" alt="Про нас">
            </div>
        </div>
    </section>

    <!-- Контакти та футер -->
    <footer class="footer" id="contacts">
        <div class="container footer-container">
            <div class="footer-col">
                <h3>OSFurniture</h3>
                <p>Ваш надійний партнер у створенні затишку. Якісні меблі за доступними цінами.</p>
                <div class="social-links">
                    <a href="#"><i class="fab fa-facebook"></i></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                    <a href="#"><i class="fab fa-telegram"></i></a>
                </div>
            </div>
            <div class="footer-col">
                <h4>Контакти</h4>
                <p><i class="fas fa-phone"></i> +380 (66) 123-45-67</p>
                <p><i class="fas fa-envelope"></i> osfurniture@gmail.com</p>
                <p><i class="fas fa-map-marker-alt"></i> м. Луцьк, вул. Привокзальна, 10</p>
            </div>
            <div class="footer-col">
                <h4>Інформація</h4>
                <ul>
                    <li><a href="#">Про нас</a></li>
                    <li><a href="#">Доставка та оплата</a></li>
                    <li><a href="#">Гарантія</a></li>
                    <li><a href="#">Повернення</a></li>
                    <li><a href="#">Контакти</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Підписка на новини</h4>
                <p>Отримуйте інформацію про акції та новинки</p>
                <form class="subscribe-form">
                    <input type="email" placeholder="Ваш email" required>
                    <button type="submit"><i class="fas fa-paper-plane"></i></button>
                </form>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 OSFurniture. Всі права захищені.</p>
        </div>
    </footer>   
</body>
</html>
