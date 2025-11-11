import { createFileRoute } from '@tanstack/react-router'

import Fundamentals from '@/components/RoutesImplementation/Fundamentals'

export const Route = createFileRoute('/Fundamentals')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <section>

      <Fundamentals/>

      {/* <PrefixSum />
      <StringBuilding />
      <TwoPointersOneInput/>
      <TwoPointersTwoInputs/>
      <SlidingWindow/>

      <BackTracking />

      <BinarySearch/>
      <DuplicateElementsLeftInsertion/>
      <DuplicateElementsRightInsertion/>
      <GreedyMaximum/>
      <GreedyMinimum/>

      <Bfs/>
      <DfsIterative/>
      <DfsRecursive/>

      <ChechPowerOfTwo/>
      <ClearKthBit/>
      <CountSetBits/>
      <DividePowerOfTwo/>
      <GetRightmostBit/>
      <MultiplyPowerOfTwo/>
      <SetKthBit/>
      <SwapVariables/>
      <TestKthBit/>
      <ToggleKthBit/>

      <Array/>
      <BinarySearchTree/>
      <BinaryTree/>
      <DoubleLinkedList/>
      <Graph/>
      <HashMap/>
      <LinkedList/>
      <Stack/>
      <Queue/>
      <Trie/>
      <UnionFind/>
      <UnionFindOptimized/>

      <BottomUp/>
      <Kadane/>
      <TopDown/>

      <BellmanFord/>
      <BfsGraph/>
      <DfsIterativeGraph/>
      <DfsRecursiveGraph/>
      <Dijkstra/>
      <Kahn/>
      <Kruskal/>
      <Prim/>
      <TopologicalSort/>

      <FindNumberOfSubarrays/>
      <SlidingWindowUsingHashmap/>

      <FindTopKElements/>

      <FastAndSlowPointer/>
      <ReverseLinkedList/>

      <CreateCopy/>
      <Diagonals/>
      <RotateTranspose/>

      <BogoSort />
      <BubbleSort />
      <BucketSort />
      <CountingSort />
      <CubeSort />
      <HeapSort />
      <InsertionSort />
      <MergeSort />
      <PancakeSort />
      <QuickSort />
      <RadixSort />
      <SelectionSort />
      <ShellSort />
      <SleepSort />
      <TimSort />

      <MonotonicIncreasing/>
      <MonotonicDecreasing/> */}

    </section>
  )
}
