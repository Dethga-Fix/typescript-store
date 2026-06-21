import MusicAlbum from '../domain/MusicAlbum';

test('should create a MusicAlbum object', () => {
  const album = new MusicAlbum(1, 'Thriller', 'Michael Jackson', 800);
  expect(album.id).toBe(1);
  expect(album.name).toBe('Thriller');
  expect(album.author).toBe('Michael Jackson');
  expect(album.price).toBe(800);
});