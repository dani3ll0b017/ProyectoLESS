import './style.less';

document.querySelector('#app').innerHTML = `

<!-- NAVBAR -->
<nav class="navbar">
   <div class="logo">

    <img src="/images/logo.jpg" alt="Logo Mundial">

    <span>World Cup 2026</span>

</div>

    <ul class="menu">
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Sedes</a></li>
        <li><a href="#">Selecciones</a></li>
        <li><a href="#">Contacto</a></li>
    </ul>
</nav>

<!-- HERO -->
<section class="hero">

    <div class="hero-text">

        <h1>FIFA World Cup 2026</h1>

        <p>
            Vive la emoción del torneo de fútbol más importante del mundo,
            celebrado en Estados Unidos, México y Canadá.
        </p>

        <button>Conocer más</button>

    </div>

    <div class="hero-image">
        <img src="/images/hero.jpg" alt="">
    </div>

</section>


<section class="cards">

    <h2>Países Anfitriones</h2>

    <div class="cards-container">

        <div class="card">

            <img src="/images/usa.jpg" alt="Estados Unidos">

            <div class="card-content">

                <h3>Estados Unidos</h3>

                <p>
                    Albergará la mayor cantidad de partidos del torneo y contará con 11 ciudades sede.
                </p>

            </div>

        </div>

        <div class="card">

            <img src="/images/mexico.jpg" alt="México">

            <div class="card-content">

                <h3>México</h3>

                <p>
                    Primer país en organizar tres Copas del Mundo en su historia.
                </p>

            </div>

        </div>

        <div class="card">

            <img src="/images/canada.jpg" alt="Canadá">

            <div class="card-content">

                <h3>Canadá</h3>

                <p>
                    Será sede por primera vez con modernos estadios y una gran afición.
                </p>

            </div>

        </div>

    </div>

</section>

<!-- HALF PANEL -->

<section class="history">

    <div class="history-image">
        <img src="/images/trophy.jpg" alt="">
    </div>

    <div class="history-text">

        <h2>La Copa Más Grande de la Historia</h2>

        <p>

            El Mundial FIFA 2026 será el primer torneo con
            48 selecciones y será organizado por Estados Unidos,
            México y Canadá, convirtiéndose en la Copa del Mundo
            más grande de la historia.

        </p>

        <button>Leer más</button>

    </div>

</section>

<!-- FOOTER -->

<footer>

    <h3>Mundial 2026</h3>

    <p>
        Proyecto realizado con Vite + LESS
    </p>

    <p>
        Universidad Católica de Honduras
    </p>

</footer>

`;