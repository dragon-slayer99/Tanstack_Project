import { createFileRoute } from '@tanstack/react-router'

import HeroSection from '@/components/HeroSection/HeroSection'
import Chart from '@/components/Notations/Chart'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <>
      <HeroSection></HeroSection>
      <Chart></Chart>
    </>
  )
}
