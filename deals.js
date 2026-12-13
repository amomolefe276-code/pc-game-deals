const deals = [
 {
    "id": 1,
    "title": "Hollow Knight",
    "normalPrice": 14.99,
    "salePrice": 7.49,
    "store": "Steam"
  },
  {
    "id": 2,
    "title": "Stardew Valley",
    "normalPrice": 13.99,
    "salePrice": 13.99,
    "store": "GOG"
  },
  {
    "id": 3,
    "title": "Celeste",
    "normalPrice": 19.99,
    "salePrice": 4.99,
    "store": "Steam"
  },
  {
    "id": 4,
    "title": "Hades",
    "normalPrice": 24.99,
    "salePrice": 12.49,
    "store": "Epic Games"
  },
  {
    "id": 5,
    "title": "Portal 2",
    "normalPrice": 9.99,
    "salePrice": 0.99,
    "store": "Steam"
  },
  {
    "id": 6,
    "title": "Terraria",
    "normalPrice": 9.99,
    "salePrice": 9.99,
    "store": "GOG"
  },
  {
    "id": 7,
    "title": "Disco Elysium",
    "normalPrice": 39.99,
    "salePrice": 9.99,
    "store": "GOG"
  },
  {
    "id": 8,
    "title": "Cuphead",
    "normalPrice": 19.99,
    "salePrice": 14.99,
    "store": "Steam"
  }
]
function getOnSaleGames(games) {
  return games.filter(function(game) {
    return game.salePrice < game.normalPrice;
  });
}
function getDiscountPercent(game) {
  if (game.salePrice >= game.normalPrice) {
    return 0;
  }
  const savings = game.normalPrice - game.salePrice;
  const percent = (savings / game.normalPrice) * 100;
  return Math.round(percent);
}
function getCheapestGame(games) {
  if (games.length === 0) return null;
  
  let cheapest = games[0];
  for (let i = 1; i < games.length; i++) {
    if (games[i].salePrice < cheapest.salePrice) {
      cheapest = games[i];
    }
  }
  return cheapest;
}
function searchByTitle(games, searchText) {
  const cleanSearch = searchText.toLowerCase();
  return games.filter(function(game) {
    return game.title.toLowerCase().includes(cleanSearch);
  });
}
function showGamesOnPage(games) {
  const container = document.getElementById("deals-list");
  container.innerHTML = "";

  for (let i = 0; i < games.length; i++) {
    const game = games[i];
    const isOnSale = game.salePrice < game.normalPrice;
  let saleTag = "";
     if (isOnSale) {
      saleTag = '<span class="badge">ON SALE</span>';
    }
  container.innerHTML += 
      '<div class="game-card">' +
        '<strong>' + game.title + '</strong>' + saleTag + '<br>' +
        'Store: ' + game.store + ' | Price: R' + game.salePrice.toFixed(2) +
      '</div>';
  }
}
showGamesOnPage(deals);
console.log("Games on sale:", getOnSaleGames(deals));
console.log("Cheapest game:", getCheapestGame(deals));
console.log("Search 'hollow':", searchByTitle(deals, "hollow"));
