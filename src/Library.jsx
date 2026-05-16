import Book from "./Book";

const Library = ({ books }) => {
    return (
        <div>
            <h2>Library</h2>
           <p>book collection: {books.length}</p>
           <p>address:</p>
           <ul>
            {
                books.map(book => <Book key={book.id} book={book}></Book>)
            }
           </ul>
        </div>
    );
};

export default Library;