document.querySelector('.hamburger-open-icon').addEventListener('click', () => {
  document.querySelector('.hamburger-menu-div').classList.toggle('active');
  document.querySelector('.hamburger-open-icon').style.display = 'none';
});

document
  .querySelector('.hamburger-close-icon')
  .addEventListener('click', () => {
    document.querySelector('.hamburger-menu-div').classList.toggle('active');
    setTimeout(() => {
      document.querySelector('.hamburger-open-icon').style.display = 'block';
    }, 200);
  });
