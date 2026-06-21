import Cart from '../service/Cart';
import Book from '../domain/Book';
import MusicAlbum from '../domain/MusicAlbum';
import Movie from '../domain/Movie';

test('new card should be empty', () => {
  const cart = new Cart();
  expect(cart.items.length).toBe(0);
});

test('should add items to cart', () => {
  const cart = new Cart();
  const book = new Book(1, 'Война и мир', 'Лев Толстой', 1200, 500);
  cart.add(book);
  expect(cart.items.length).toBe(1);
});

test('should calculate total cost', () => {
  const cart = new Cart();
  cart.add(new Book(1, 'Война и мир', 'Лев Толстой', 1200, 500));
  cart.add(new MusicAlbum(2, 'Thriller', 'Michael Jackson', 800));
  cart.add(new Movie(3, 'Мстители', 2012, 'США', 'Avengers Assemble!', ['фантастика'], '137 мин.', 300));
  expect(cart.totalCost()).toBe(2300);
});

test('should calculate total cost with discount', () => {
  const cart = new Cart();
  cart.add(new Book(1, 'Война и мир', 'Лев Толстой', 1000, 500));
  expect(cart.totalCostWithDiscount(10)).toBe(900);
});

test('should remove item by id', () => {
  const cart = new Cart();
  cart.add(new Book(1, 'Война и мир', 'Лев Толстой', 1000, 500));
  cart.add(new MusicAlbum(2, 'Thriller', 'Michael Jackson', 800));
  cart.removeById(1);
  expect(cart.items.length).toBe(1);
  expect(cart.items[0].id).toBe(2);
});