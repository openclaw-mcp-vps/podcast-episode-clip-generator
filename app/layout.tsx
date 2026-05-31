import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PodClip — Auto-generate social media clips from podcasts',
  description: 'AI-powered podcast clip generator. Upload your episode, get ready-to-post social media clips with captions and waveforms in minutes.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1a853fe9-c02f-4616-88ba-f8284121c6e5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
