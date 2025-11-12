import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import { useEffect, useState } from 'react'

import appCss from '../styles.css?url'
import DupHeader from '@/components/Header/DupHeader/DupHeader'

import Loader from '@/components/Loading/Loader'
import NotFound from '@/components/NotFound/NotFound'
import Footer from '@/components/Footer/Footer'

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
        title: 'AlgoSphere',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),

  shellComponent: RootDocument,
  notFoundComponent: () => <NotFound />,
})

function RootDocument({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const handleReady = () => setTimeout(() => setIsLoading(false), 1000)

    if (document.readyState === 'complete') {
      handleReady()
    } else {
      window.addEventListener('load', handleReady)
    }

    return () => window.removeEventListener('load', handleReady)
  }, [])
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {isLoading && <Loader />}
        {!isLoading && (
          <>
            <DupHeader />
            {children}
            <Footer/>
            
          </>
        )}
        <Scripts />
      </body>
    </html>
  )
}
