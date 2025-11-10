import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/advance')({
  component: RouteComponent,
})

function RouteComponent() {
  return <h1 style={{color: 'red', fontSize: '3rem', textAlign: 'center'}}>Hello "/advance"!</h1>
}
