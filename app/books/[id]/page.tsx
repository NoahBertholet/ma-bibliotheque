import { eq } from 'drizzle-orm'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { deleteBook } from '@/app/actions'
import BookMeta from '@/components/BookMeta'
import { db } from '@/db'
import { books } from '@/db/schema'

type BookPageProps = {
  params: Promise<{ id: string }>
}

export default async function BookPage({ params }: BookPageProps) {
  await connection()
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()

  const [book] = await db.select().from(books).where(eq(books.id, id))
  if (!book) notFound()

  return (
    <article>
      <h1 className="text-2xl font-bold">{book.title}</h1>
      <BookMeta author={book.author} createdAt={book.createdAt} />
      <p className="mt-4 whitespace-pre-line">{book.summary}</p>
      <div className="mt-6 flex gap-3">
        <Link
          href={`/books/${book.id}/edit`}
          className="rounded border border-slate-300 px-4 py-2 hover:bg-slate-100"
        >
          Modifier
        </Link>
        <form action={deleteBook.bind(null, book.id)}>
          <button
            type="submit"
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-500"
          >
            Supprimer
          </button>
        </form>
      </div>
    </article>
  )
}
