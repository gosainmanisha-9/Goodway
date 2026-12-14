import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import Footer from '../components/Footer'
import Header from '../components/Header.tsx'
import { LocaleProvider } from '../i18n'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Goodway — Good rides. Good days.',
      },
      {
        name: 'description',
        content:
          'Find the right ride for every kind of day: city rides, airport transfers, outstation trips, hourly rentals and more.',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  component: RootLayout,
  shellComponent: RootDocument,
})

function RootLayout() {
  return (
    <LocaleProvider>
      <Header />
      <Outlet />
      <Footer />
    </LocaleProvider>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="min-w-[320px] bg-cream font-sans text-ink antialiased selection:bg-[#f8c7b5] selection:text-ink">
        <div
          id="app"
          className="pt-[78px] max-[900px]:pt-[70px] max-[640px]:pt-[67px]"
        >
          {children}
        </div>
        <Scripts />
      </body>
    </html>
  )
}
