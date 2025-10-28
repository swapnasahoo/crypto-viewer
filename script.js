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

fetch(
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&x_cg_demo_api_key=CG-5ebrVWjqXWmDjP8WXsaoDXjf'
)
  .then((response) => response.json())
  .then((coins) => {
    let html = '';

    coins.forEach((coinsValue) => {
      html += `
       <div class="crypto-container">
          <p class="market-rank">${coinsValue.market_cap_rank}</p>
          <img
            src="${coinsValue.image}"
            alt=""
            height="35px"
            width="35px"
            class="crypto-img"
          />
          <strong class="crypto-name">${coinsValue.name}</strong>
          <p class="current-price">$${coinsValue.current_price.toFixed(2)}</p>
        </div>`;

      document.querySelector(
        '.home'
      ).innerHTML = `<div class="crypto-container crypto-header">
          <strong class="crypto-name">Currency Name</strong>
          <p class="current-price">Price</p>
        </div>
        ${html}`;
    });
  });
