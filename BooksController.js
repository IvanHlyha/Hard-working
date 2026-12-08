import axios from 'axios';

class BookController {
    async getAllBooks() {
        return axios.get('https://demoqa.com/BookStore/v1/Books');
    }

 
async getBook(isbn) {
   return await axios.get(`https://demoqa.com/BookStore/v1/Book?ISBN=${isbn}`);
}

async postAuthorized() {
    return await axios.post('https://demoqa.com/Account/v1/Authorized', { userName: 'Tomy', password: 'RZf@mLXdRbbq@8W'});
}

async addBook() {
    return await axios.post('https://demoqa.com/BookStore/v1/Books', {
  'userId': '29a60493-f7f1-47a9-80fa-23197905c6f1',
  'collectionOfIsbns': [
    {
      'isbn': '9781449325862'
    }
  ]},
   {headers: { Authorization:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyTmFtZSI6IlRvbXkiLCJwYXNzd29yZCI6IlJaZkBtTFhkUmJicUA4VyIsImlhdCI6MTc5NjQxODI2Mn0.Au1RJInrAe79Fbgp7yDsKoqnjtoTqkgdeuZ_7Czdis8"}
})
}

async deleteBook() {
     await axios.post('https://demoqa.com/BookStore/v1/Books', {
  'userId': '29a60493-f7f1-47a9-80fa-23197905c6f1',
  'collectionOfIsbns': [
    {
      'isbn': '9781449331818'
    }
  ]},
   {headers: { Authorization:'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyTmFtZSI6IlRvbXkiLCJwYXNzd29yZCI6IlJaZkBtTFhkUmJicUA4VyIsImlhdCI6MTc5NjQxODI2Mn0.Au1RJInrAe79Fbgp7yDsKoqnjtoTqkgdeuZ_7Czdis8'}
})
return await axios.delete('https://demoqa.com/BookStore/v1/Book', 
    {data: 
        {'isbn': '9781449331818',
        'userId': '29a60493-f7f1-47a9-80fa-23197905c6f1'}, 
  headers: 
  {Authorization:'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyTmFtZSI6IlRvbXkiLCJwYXNzd29yZCI6IlJaZkBtTFhkUmJicUA4VyIsImlhdCI6MTc5NjQxODI2Mn0.Au1RJInrAe79Fbgp7yDsKoqnjtoTqkgdeuZ_7Czdis8'}
})
}

}
 

export default new BookController();
