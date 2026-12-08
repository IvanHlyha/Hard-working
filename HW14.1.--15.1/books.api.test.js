import BookController from '../BooksController.js';
test('Get all books', async () => {
    const response = await BookController.getAllBooks();
    expect(response.status).toBe(200);
    expect(response.data.books.length).toBe(8);
    expect(response.data.books[0].title).toBe('Git Pocket Guide');
})

test('Get book by ISBN', async () => {
    const response = await BookController.getBook('9781449325862');
    expect(response.status).toBe(200);
    expect(response.data.isbn).toBe('9781449325862');
    expect(response.data.title).toBe('Git Pocket Guide');
    expect(response.data.author).toBe('Richard E. Silverman')
})
test('Check user authorized', async () => {
    const response = await BookController.postAuthorized();
    expect(response.status).toBe(200);
    expect(typeof response.data).toBe('boolean');
    expect(response.data).toBe(true);
})

 test('Add book', async () => {
    const response = await BookController.addBook();
  expect(response.status).toBe(201);
  expect(response.data.books[0].isbn).toBe('9781449325862');
})

test('Delete book', async () => {
    let response = await BookController.deleteBook();
  // expect(response.status).toBe(204);
  // console.log(response.data)
  // expect(response.data.books[0].isbn).toBe('9781449331818');
  response = await BookController.deleteBook();
expect(response.status).toBe(204);
})

