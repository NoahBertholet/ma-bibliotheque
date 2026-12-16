type bookDateProps = {
  date: Date
}

export default function bookDate({ date }: bookDateProps) {
  return (
    <p className="text-sm text-slate-500">
      Ajouté le{' '}
      <time dateTime={date.toISOString()}>
        {date.toLocaleDateString('fr-BE')}
      </time>
    </p>
  )
}