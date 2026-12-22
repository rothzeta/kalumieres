<template>
  <header>
    <div class="logo">
      <a href="/">
        <img src="~/assets/img/ka-lumieres-lampe-only.png" alt="Ka Lumières" width="50" height="50">
      </a>
    </div>
    <nav aria-label="Navigation principale">
      <ul class="mb-0 p-0">
        <li class="d-none d-md-block"><a href="/#home">Accueil</a></li>
        <li><a href="/#services">Services</a></li>
        <li><a href="/#about">À&nbsp;propos</a></li>
        <li><a href="/#contact">Contact</a></li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background-color: #fff;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
}

/** on mobile should not be position: fixed */
@media (max-width: 768px) {
  header {
    position: relative;
  }
}

.logo img {
  height: 50px;
  width: auto;
}

nav ul {
  display: flex;
  list-style: none;
}

nav li {
  margin: 0 10px;
}

nav a {
  color: #333;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

nav a:hover,
nav a:focus-visible {
  color: var(--brand-gold-text);
}
</style>
