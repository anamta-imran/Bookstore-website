import Card from "./Card";

const Book = ({ data, showDescription = false }) => {
  if (!data?.length) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-surface px-6 py-16 text-center">
        <p className="font-display text-2xl text-ink">No books found</p>
        <p className="mt-2 text-sm text-muted">
          Try a different search or category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {data.map((book) => (
        <Card
          key={book.id}
          id={book.id}
          title={book.title}
          author={book.author}
          genre={book.genre}
          price={book.price}
          oldPrice={book.oldPrice}
          rating={book.rating}
          image={book.image}
          description={book.description}
          showDescription={showDescription}
        />
      ))}
    </div>
  );
};

export default Book;
