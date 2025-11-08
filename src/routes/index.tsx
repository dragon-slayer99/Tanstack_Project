import { createFileRoute } from '@tanstack/react-router'


import HeroSection from '@/components/HeroSection/HeroSection'
import Chart from '@/components/Notations/Chart'
import DataStructureOperationsTable from '@/components/Notations/DataStructureOperationsTable'
import SortingAlgorithmsTable from '@/components/Notations/SortingAlgorithmsTable'
import CardLayout from '@/components/CardLayout/CardLayout'
import Loader from '@/components/Loading/Loader'


export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <>
      {/* <Suspense fallback={<Loader />}> */}
      <HeroSection></HeroSection>
      <Chart></Chart>
      <DataStructureOperationsTable></DataStructureOperationsTable>
      <SortingAlgorithmsTable></SortingAlgorithmsTable>
      <CardLayout></CardLayout>

      {/* </Suspense> */}
    </>
  )
}
