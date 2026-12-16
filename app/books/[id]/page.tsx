import { eq } from 'drizzle-orm'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { deletebook } from '@/app/actions'
import bookDate from '@/components/BookMeta'
import { db } from '@/db'
import { books } from '@/db/schema'

type bookPageProps = {
  params: Promise<{ id: string }>
}

export default async function bookPage({ params }: bookPageProps) {
  await connection()
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()

  const [book] = await db.select().from(books).where(eq(books.id, id))
  if (!book) notFound()

  return (
    <article>
      <h1 className="text-2xl font-bold">{book.title}</h1>
      <bookDate date={book.createdAt} />
      <p className="mt-4 whitespace-pre-line">{book.description}</p>
      <div className="mt-6 flex gap-3">
        <Link
          href={`/books/${book.id}/edit`}
          className="rounded border border-slate-300 px-4 py-2 hover:bg-slate-100"
        >
          Modifier
        </Link>
        <form action={deletebook.bind(null, book.id)}>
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