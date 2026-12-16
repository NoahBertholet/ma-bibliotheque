type BookFormProps = {
  action: (formData: FormData) => Promise<void>
  submitLabel: string
  book?: { title: string; author: string; summary: string }
}

export default function BookForm({ action, submitLabel, book }: BookFormProps) {
  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="title" className="font-medium">
          Titre
        </label>
        <input
          id="title"
          name="title"
          defaultValue={book?.title}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="author" className="font-medium">
          Auteur
        </label>
        <input
          id="author"
          name="author"
          defaultValue={book?.author}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="summary" className="font-medium">
          Résumé
        </label>
        <textarea
          id="summary"
          name="summary"
          rows={5}
          defaultValue={book?.summary}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <button
        type="submit"
        className="self-start rounded bg-slate-800 px-4 py-2 text-white hover:bg-slate-700"
      >
        {submitLabel}
      </button>
    </form>
  )
}
