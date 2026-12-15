import '../globals.css'

export default function RedirectLayout({children}: Readonly<{children: React.ReactNode}>) {
    return (
        <html lang="en" data-theme="light" className="h-full antialiased">
            <body className="flex min-h-full flex-col">{children}</body>
        </html>
    )
}
