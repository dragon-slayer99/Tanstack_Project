import { createFileRoute } from '@tanstack/react-router'

import Fundamentals from '@/components/RoutesImplementation/Fundamentals'

export const Route = createFileRoute('/Fundamentals')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Fundamentals />
}
