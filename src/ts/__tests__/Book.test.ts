import Book from '../domain/Book';

test('should create a Book object', () => {
  const book = new Book(1, 'Война и мир', 'Лев Толстой', 1200, 500);
  expect(book.id).toBe(1);
  expect(book.name).toBe('Война и мир');
  expect(book.author).toBe('Лев Толстой');
  expect(book.price).toBe(1200);
  expect(book.pages).toBe(500);
});