import { createFileRoute } from '@tanstack/react-router'

import PrefixSum from '@/components/CodeImplementation/array/PrefixSum'
import SlidingWindow from '@/components/CodeImplementation/array/SlidingWindow'
import StringBuilding from '@/components/CodeImplementation/array/StringBuilding'
import TwoPointersOneInput from '@/components/CodeImplementation/array/TwoPointersOneInput'
import TwoPointersTwoInputs from '@/components/CodeImplementation/array/TwoPointersTwoInputs'
import BackTracking from '@/components/CodeImplementation/backtracking/BackTracking'


export const Route = createFileRoute('/Fundamentals')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <PrefixSum />
      <SlidingWindow />
      <StringBuilding />
      <TwoPointersOneInput/>
      <TwoPointersTwoInputs/>
      <BackTracking />
    </>
  )
}
