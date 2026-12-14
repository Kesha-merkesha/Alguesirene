export const economy = {
  schemaVersion: 1, startingFish: 1000, startingCorals: ['bronze'], maxCorals: 60,
  currencies: { bronze: { label: 'Бронза', value: 1 }, silver: { label: 'Серебро', value: 29 }, gold: { label: 'Золото', value: 493 } },
  corals: [
    { id: 'bronze', name: 'Медный веер', rarity: 'Обычный', currency: 'bronze', price: 100, seconds: 60, amount: 10, capacity: 6, color: '#ce8763', description: 'Тёплые ветви, которые рождают бронзовые монетки.' },
    { id: 'silver', name: 'Лунный коралл', rarity: 'Редкий', currency: 'silver', price: 300, seconds: 180, amount: 2, capacity: 6, color: '#b7c8e5', description: 'Перламутровые ветви мерцают в лунном свете.' },
    { id: 'gold', name: 'Солнечная корона', rarity: 'Особый', currency: 'gold', price: 600, seconds: 600, amount: 1, capacity: 6, color: '#f0ce84', description: 'Золотые побеги хранят искры далёкого солнца.' }
  ]
};
