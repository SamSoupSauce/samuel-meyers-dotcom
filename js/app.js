$(function () {
  // 1. Theme initialization & toggle (Pico.css data-theme="light" | "dark")
  var $html = $('html');
  var $toggle = $('#theme-toggle');

  function applyTheme(theme) {
    $html.attr('data-theme', theme);
    localStorage.setItem('theme', theme);
    $toggle.text(theme === 'dark' ? '☀️ Light' : '🌙 Dark');
  }

  var savedTheme = localStorage.getItem('theme');
  if (!savedTheme) {
    savedTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  applyTheme(savedTheme);

  $toggle.on('click', function () {
    var nextTheme = $html.attr('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });

  // 2. SPA Hash Router + Markdown Renderer
  var routes = {
    '/': { file: 'content/home.md', title: 'Samuel L. Meyers | AI Models, Edge Inference & Agricultural Automation' },
    '/projects': { file: 'content/projects.md', title: 'Projects & Open Source Systems | Samuel L. Meyers' },
    '/announcements': { file: 'content/announcements.md', title: 'Announcements & Release Notes | Samuel L. Meyers' }
  };

  var $app = $('#app');

  function getRoute() {
    var hash = window.location.hash.replace(/^#/, '');
    if (!hash || hash === '') return '/';
    return routes[hash] ? hash : '/';
  }

  function renderRoute() {
    var routeKey = getRoute();
    var route = routes[routeKey];

    // Update active nav link
    $('nav a[data-route]').removeClass('active');
    $('nav a[data-route="' + routeKey + '"]').addClass('active');

    document.title = route.title;
    $app.attr('aria-busy', 'true');

    $.get(route.file)
      .done(function (md) {
        $app.html(marked.parse(md));
        $app.attr('aria-busy', 'false');
        window.scrollTo(0, 0);
      })
      .fail(function () {
        $app.html('<article><h2>404</h2><p>Could not load page content.</p></article>');
        $app.attr('aria-busy', 'false');
      });
  }

  $(window).on('hashchange', renderRoute);
  renderRoute();

  // 3. Smooth scroll to top
  $('.back-to-top').on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 250);
  });
});
