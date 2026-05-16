
const Book = ({ book }) => {
    return (
        <div>
            <h3>Name: {book.name}</h3>
            <p>Author: {book.author}</p>
            <p>Price: ${book.price}</p>
        </div>
    );
};

export default Book;