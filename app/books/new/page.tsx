import { createBook } from '@/app/actions'
import BookForm from '@/components/BookForm'

export default function NewBookPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Ajouter un livre</h1>
      <BookForm action={createBook} submitLabel="Ajouter" />
    </>
  )
}
