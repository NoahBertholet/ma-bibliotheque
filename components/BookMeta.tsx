type BookMetaProps = {
  author: string
  createdAt: Date
}

export default function BookMeta({ author, createdAt }: BookMetaProps) {
  return (
    <p className="text-sm text-slate-500">
      {author} · ajouté le{' '}
      <time dateTime={createdAt.toISOString()}>
        {createdAt.toLocaleDateString('fr-BE')}
      </time>
    </p>
  )
}
