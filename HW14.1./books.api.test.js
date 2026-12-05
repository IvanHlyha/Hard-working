import axios from 'axios';

test('Get all books', async () => {
    const response = await axios.get('https://demoqa.com/BookStore/v1/Books');
    expect(response.status).toBe(200);
    expect(response.data.books.length).toBe(8);
    expect(response.data.books[0].title).toBe('Git Pocket Guide');
})

test('Get book by ISBN', async () => {
    const response = await axios.get('https://demoqa.com/BookStore/v1/Book?ISBN=9781449325862');
    expect(response.status).toBe(200);
    expect(response.data.isbn).toBe('9781449325862');
    expect(response.data.title).toBe('Git Pocket Guide');
    expect(response.data.author).toBe('Richard E. Silverman')
})
test('Check user authorized', async () => {
    const response = await axios.post('https://demoqa.com/Account/v1/Authorized', { userName: 'Tomy', password: 'RZf@mLXdRbbq@8W'});
    expect(response.status).toBe(200);
    expect(typeof response.data).toBe('boolean');
    expect(response.data).toBe(true);
})

 test('Add book', async () => {
    const response = await axios.post('https://demoqa.com/BookStore/v1/Books', {
  'userId': '29a60493-f7f1-47a9-80fa-23197905c6f1',
  'collectionOfIsbns': [
    {
      'isbn': '9781449325862'
    }
  ]},
   {headers: { Authorization:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyTmFtZSI6IlRvbXkiLCJwYXNzd29yZCI6IlJaZkBtTFhkUmJicUA4VyIsImlhdCI6MTc5NjQxODI2Mn0.Au1RJInrAe79Fbgp7yDsKoqnjtoTqkgdeuZ_7Czdis8"}
})
  expect(response.status).toBe(201);
  expect(response.data.books[0].isbn).toBe('9781449325862');
})

// test('Delete book', asynk () => {
//     let response = await axios.post('https://demoqa.com/BookStore/v1/Book', {
//         'userId': '29a60493-f7f1-47a9-80fa-23197905c6f1'
//         'collectionOfIsbn': [ 
//             {
//                 'isbn': '9781449331818'
//             }
//         ]
//         response = await axios.delete('https://demoqa.com/BookStore/v1/Book'), {
//   'isbn': '9781449331818',
//   'userId': '29a60493-f7f1-47a9-80fa-23197905c6f1'
// }
//     })
// })
// 1. название теста
// 2. респонс через лет 
// 3. прописать хедерс -- авторизацию и в него барер токен 
// 4. между добавлением и удалением ничего не ставить, будет просто второй респонс 
// 5. по 2 проверки после каждного
// 6. обратить внимание на статус коды из документации и указать именно их 


test('Delete book', async () => {
    let response = await axios.post('https://demoqa.com/BookStore/v1/Books', {
  'userId': '29a60493-f7f1-47a9-80fa-23197905c6f1',
  'collectionOfIsbns': [
    {
      'isbn': '9781449331818'
    }
  ]},
   {headers: { Authorization:'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyTmFtZSI6IlRvbXkiLCJwYXNzd29yZCI6IlJaZkBtTFhkUmJicUA4VyIsImlhdCI6MTc5NjQxODI2Mn0.Au1RJInrAe79Fbgp7yDsKoqnjtoTqkgdeuZ_7Czdis8'}
})
  expect(response.status).toBe(201);
  console.log(response.data)
  expect(response.data.books[0].isbn).toBe('9781449331818');
  response = await axios.delete('https://demoqa.com/BookStore/v1/Book', 
    {data: 
        {'isbn': '9781449331818',
        'userId': '29a60493-f7f1-47a9-80fa-23197905c6f1'}, 
  headers: 
  {Authorization:'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyTmFtZSI6IlRvbXkiLCJwYXNzd29yZCI6IlJaZkBtTFhkUmJicUA4VyIsImlhdCI6MTc5NjQxODI2Mn0.Au1RJInrAe79Fbgp7yDsKoqnjtoTqkgdeuZ_7Czdis8'}
})
expect(response.status).toBe(204);
})

