'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { db } from '@/db'
import { books } from '@/db/schema'

function readBookForm(formData: FormData) {
  return {
    title: String(formData.get('title')),
    author: String(formData.get('author')),
    summary: String(formData.get('summary')),
  }
}

export async function createBook(formData: FormData) {
  await db.insert(books).values(readBookForm(formData))

  revalidatePath('/')
  redirect('/')
}

export async function updateBook(id: number, formData: FormData) {
  await db.update(books).set(readBookForm(formData)).where(eq(books.id, id))

  revalidatePath('/')
  revalidatePath(`/books/${id}`)
  redirect(`/books/${id}`)
}

export async function deleteBook(id: number) {
  await db.delete(books).where(eq(books.id, id))

  revalidatePath('/')
  redirect('/')
}
