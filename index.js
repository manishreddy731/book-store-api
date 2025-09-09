// Common setup for all tasks
const axios = require('axios');
const BASE_URL = 'https://fakerestapi.azurewebsites.net/api/v1';

// Task 1: Get all books
async function getAllBooks() {
  try {
    const response = await axios.get(`${BASE_URL}/Books`);
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
}

getAllBooks();

// Task 2: Get book details based on ISBN (using id as ISBN)
async function getBookByISBN(isbn) {
  try {
    const response = await axios.get(`${BASE_URL}/Books/${isbn}`);
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
}

getBookByISBN(1); // Example: using id=1 as ISBN

// Task 3: Get all books by Author
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${BASE_URL}/Books`);
    // Filtering by author (mock example, as API has no author field)
    const books = response.data.filter(book => book.title.toLowerCase().includes(author.toLowerCase()));
    console.log(books);
  } catch (error) {
    console.error(error.message);
  }
}

getBooksByAuthor('book'); // Example search by "book" in title

// Task 4: Get all books based on Title
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`${BASE_URL}/Books`);
    // Filter books by checking if title includes the search string
    const books = response.data.filter(book => book.title.toLowerCase().includes(title.toLowerCase()));
    console.log(books);
  } catch (error) {
    console.error(error.message);
  }
}

getBooksByTitle('book'); // Example search for "book" in title

// Task 5: Get book review (mocked)
async function getBookReview(isbn) {
  try {
    console.log(`Reviews for book with id ${isbn}:`);
    // Mocked reviews
    const reviews = [
      { user: 'Alice', comment: 'Great book!' },
      { user: 'Bob', comment: 'Very informative.' }
    ];
    console.log(reviews);
  } catch (error) {
    console.error(error.message);
  }
}

getBookReview(1); // Example: book id = 1

// Task 6: Register new user (mocked)
async function registerUser(username, password) {
  try {
    console.log(`User '${username}' registered successfully with password '${password}'.`);
  } catch (error) {
    console.error(error.message);
  }
}

// Example usage
registerUser('manishreddy', 'securepassword');

// Task 7: Login as a registered user (mocked)
async function loginUser(username, password) {
  try {
    console.log(`User '${username}' logged in successfully.`);
  } catch (error) {
    console.error(error.message);
  }
}

// Example usage
loginUser('manishreddy', 'securepassword');

// Task 8: Add or modify a book review (mocked)
async function addOrModifyReview(isbn, username, review) {
  try {
    console.log(`Review by '${username}' for book ID ${isbn} added/modified: "${review}"`);
  } catch (error) {
    console.error(error.message);
  }
}

// Example usage
addOrModifyReview(1, 'manishreddy', 'Excellent book!');

// Task 9: Delete a book review added by a particular user (mocked)
async function deleteReview(isbn, username) {
  try {
    console.log(`Review by '${username}' for book ID ${isbn} deleted successfully.`);
  } catch (error) {
    console.error(error.message);
  }
}

// Example usage
deleteReview(1, 'manishreddy');

// Task 10: Get all books using async callback function
function getAllBooksCallback(callback) {
  axios.get(`${BASE_URL}/Books`)
    .then(response => callback(null, response.data))
    .catch(error => callback(error));
}

// Example usage
getAllBooksCallback((err, data) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log(data);
  }
});

// Task 11: Search by ISBN using Promises
function searchByISBN(isbn) {
  axios.get(`${BASE_URL}/Books/${isbn}`)
    .then(response => {
      console.log(response.data);
    })
    .catch(error => {
      console.error(error.message);
    });
}

// Example usage
searchByISBN(1); // Searching book with ID = 1

// Task 12: Search books by Author
function searchByAuthor(author) {
  axios.get(`${BASE_URL}/Books`)
    .then(response => {
      // Mock: filter books by title containing author name
      const books = response.data.filter(book => book.title.toLowerCase().includes(author.toLowerCase()));
      console.log(books);
    })
    .catch(error => {
      console.error(error.message);
    });
}

// Example usage
searchByAuthor('book'); // Searching for "book" in title as mock author

// Task 13: Search books by Title
function searchByTitle(title) {
  axios.get(`${BASE_URL}/Books`)
    .then(response => {
      const books = response.data.filter(book => book.title.toLowerCase().includes(title.toLowerCase()));
      console.log(books);
    })
    .catch(error => {
      console.error(error.message);
    });
}

// Example usage
searchByTitle('book'); // Searching for "book" in title
