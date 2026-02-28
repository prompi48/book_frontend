import './App.css';
import { useState, useEffect } from 'react';
function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://potential-acorn-jjq6xxwxvvjq2jqjg-5001.app.github.dev/books");

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        setBooks(result.books || []);
      } catch (err) {
        console.log(err.message);
      }
    };

    fetchData();
  }, []);

  const bookList = books.map((b, idx) => (
    <article className="book-card" key={b.id ?? idx}>
      <div className="book-image">
        <img src={b.image_url} alt={b.title} />
      </div>
      <div className="book-info">
        <h3 className="book-title">{b.title}</h3>
        <button className="book-author">{b.author}</button>
        {b.price ? <p className="book-price">${b.price}</p> : null}
      </div>
    </article>
  ));

  return (
    <div className="App">
      <header className="App-header">
        <div className="header-top">
          <button className="header-title-button">Jim'Store</button>
          <div className="header-controls">
            <button className="header-components-button">Categories</button>
            <div className="search-box">
              <input type="text" placeholder="Search books..." />
              <button>🔍</button>
            </div>
            <button className="header-components-button">Orders</button>
            <button className="header-components-button">Account</button>
            <button className="header-components-button">TH</button>
            <button className="header-components-button">Cart</button>
          </div>
        </div>
      </header>

      <main>
        <section className="book-grid">
          {bookList}
        </section>
      </main>

      <footer className="App-footer">
        <p>&copy; 2026 Jim's Corp. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
