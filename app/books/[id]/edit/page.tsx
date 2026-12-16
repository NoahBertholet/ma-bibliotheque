import { eq } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { updateBook } from '@/app/actions'
import BookForm from '@/components/BookForm'
import { db } from '@/db'
import { books } from '@/db/schema'

type EditBookPageProps = {
  params: Promise<{ id: string }>
}

export default async function EditBookPage({ params }: EditBookPageProps) {
  await connection()
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()

  const [book] = await db.select().from(books).where(eq(books.id, id))
  if (!book) notFound()

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Modifier le livre</h1>
      <BookForm
        action={updateBook.bind(null, book.id)}
        submitLabel="Enregistrer"
        book={book}
      />
    </>
  )
}
