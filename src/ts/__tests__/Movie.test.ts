import Movie from '../domain/Movie';

test('should create a Movie object', () => {
  const movie = new Movie(
    1,
    'Мстители',
    2012,
    'США',
    'Avengers Assemble!',
    ['фантастика', 'боевик', 'фэнтези', 'приключения'],
    '137 мин. / 02:17',
    300,
  );

  expect(movie.id).toBe(1);
  expect(movie.name).toBe('Мстители');
  expect(movie.year).toBe(2012);
  expect(movie.country).toBe('США');
  expect(movie.tagline).toBe('Avengers Assemble!');
  expect(movie.genre).toEqual(['фантастика', 'боевик', 'фэнтези', 'приключения']);
  expect(movie.duration).toBe('137 мин. / 02:17');
  expect(movie.price).toBe(300);
});