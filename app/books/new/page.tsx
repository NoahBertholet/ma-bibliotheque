import bookForm from '@/components/BookForm'
import { createbook } from '@/app/actions'

export default function NewbookPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Nouvel book</h1>
      <bookForm action={createbook} submitLabel="Ajouter" />
    </>
  )
}
