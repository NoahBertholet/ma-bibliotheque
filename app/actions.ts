'use server'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { db } from '@/db'
import { books } from '@/db/schema'

export async function createbook(formData: FormData) {
  const title = String(formData.get('title'))
  const description = String(formData.get('description'))

  await db.insert(books).values({ title, description })

  revalidatePath('/')
  redirect('/')
}

export async function updatebook(id: number, formData: FormData) {
  const title = String(formData.get('title'))
  const description = String(formData.get('description'))

  await db.update(books).set({ title, description }).where(eq(books.id, id))

  revalidatePath('/')
  revalidatePath(`/books/${id}`)
  redirect(`/books/${id}`)
}

export async function deletebook(id: number) {
  await db.delete(books).where(eq(books.id, id))

  revalidatePath('/')
  redirect('/')
}
