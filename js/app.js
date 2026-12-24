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

  // 2. Active nav link highlighting
  var currentPath = window.location.pathname.split('/').pop() || 'index.html';
  $('nav a[data-page]').each(function () {
    if ($(this).attr('data-page') === currentPath) {
      $(this).addClass('active');
    }
  });

  // 3. Smooth scroll to top
  $('.back-to-top').on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 250);
  });

  // 4. Tag filtering (used on projects.html and announcements.html)
  $('.filter-btn').on('click', function () {
    var filter = $(this).data('filter');
    $('.filter-btn').addClass('outline');
    $(this).removeClass('outline');

    if (filter === 'all') {
      $('.filterable-item').show();
    } else {
      $('.filterable-item').each(function () {
        var tags = ($(this).data('tags') || '').toString().split(',');
        if (tags.indexOf(filter) !== -1) {
          $(this).show();
        } else {
          $(this).hide();
        }
      });
    }
  });
});
