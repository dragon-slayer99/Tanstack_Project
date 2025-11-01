import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/Fundamentals')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <h1
      style={{
        fontSize: '3rem',
        color: 'var(--primary-500)',
        fontWeight: '900',
        textAlign: 'center',
      }}
    >
      We are inside Fundamentals page!!
    </h1>
  )
}
