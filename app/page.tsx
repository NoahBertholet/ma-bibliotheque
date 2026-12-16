import bookDate from '@/components/BookMeta'
import { db } from '@/db'
import { books } from '@/db/schema'

export default async function HomePage() {
  await connection()
  const allbooks = await db.select().from(books).orderBy(desc(books.createdAt))

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">books</h1>
      {allbooks.length === 0 ? (
        <p className="text-slate-500">Aucun book pour l’instant.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {allbooks.map((book) => (
            <li key={book.id}>
              <article className="rounded border border-slate-200 bg-white p-4">
                <h2 className="text-lg font-semibold">
                  <Link href={`/books/${book.id}`} className="hover:underline">
                    {book.title}
                  </Link>
                </h2>
                <bookDate date={book.createdAt} />
                <p className="mt-2 line-clamp-2">{book.description}</p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
