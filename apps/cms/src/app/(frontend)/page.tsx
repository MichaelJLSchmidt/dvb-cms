import { redirect } from 'next/navigation'

/** The public site lives on GitHub Pages; this app only serves the CMS. */
export default function Home() {
  redirect('/admin')
}
