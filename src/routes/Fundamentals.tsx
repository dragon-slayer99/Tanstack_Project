import { createFileRoute } from '@tanstack/react-router'

import PrefixSum from '@/components/CodeImplementation/array/PrefixSum'
import SlidingWindow from '@/components/CodeImplementation/array/SlidingWindow'
import StringBuilding from '@/components/CodeImplementation/array/StringBuilding'
import TwoPointersOneInput from '@/components/CodeImplementation/array/TwoPointersOneInput'
import TwoPointersTwoInputs from '@/components/CodeImplementation/array/TwoPointersTwoInputs'


import BackTracking from '@/components/CodeImplementation/backtracking/BackTracking'


import BinarySearch from '@/components/CodeImplementation/binary_search/BinarySearch'
import DuplicateElementsLeftInsertion from '@/components/CodeImplementation/binary_search/DuplicateElementsLeftInsertion'
import DuplicateElementsRightInsertion from '@/components/CodeImplementation/binary_search/DuplicateElementsRightInsertion'
import GreedyMaximum from '@/components/CodeImplementation/binary_search/GreedyMaximum'
import GreedyMinimum from '@/components/CodeImplementation/binary_search/GreedyMinimum'


import Bfs from '@/components/CodeImplementation/binary_tree/Bfs'
import DfsIterative from '@/components/CodeImplementation/binary_tree/DfsIterative'
import DfsRecursive from '@/components/CodeImplementation/binary_tree/DfsRecursive'


import ChechPowerOfTwo from '@/components/CodeImplementation/bit_manipulation/CheckPowerOfTwo'
import ClearKthBit from '@/components/CodeImplementation/bit_manipulation/ClearKthBit'
import CountSetBits from '@/components/CodeImplementation/bit_manipulation/CountSetBits'
import DividePowerOfTwo from '@/components/CodeImplementation/bit_manipulation/DividePowerOfTwo'
import GetRightmostBit from '@/components/CodeImplementation/bit_manipulation/GetRightmostBit'
import MultiplyPowerOfTwo from '@/components/CodeImplementation/bit_manipulation/MultiplyPowerOfTwo'
import SetKthBit from '@/components/CodeImplementation/bit_manipulation/SetKthBit'
import SwapVariables from '@/components/CodeImplementation/bit_manipulation/SwapVariables'
import TestKthBit from '@/components/CodeImplementation/bit_manipulation/TestKthBit'
import ToggleKthBit from '@/components/CodeImplementation/bit_manipulation/ToggleKthBit'


import Array from '@/components/CodeImplementation/data_structures/Array'
import BinarySearchTree from '@/components/CodeImplementation/data_structures/BinarySearchTree'
import BinaryTree from '@/components/CodeImplementation/data_structures/BinaryTree'
import DoubleLinkedList from '@/components/CodeImplementation/data_structures/DoublyLinkedList'
import Graph from '@/components/CodeImplementation/data_structures/Graph'
import HashMap from '@/components/CodeImplementation/data_structures/HashMap'
import LinkedList from '@/components/CodeImplementation/data_structures/LinkedList'
import Trie from '@/components/CodeImplementation/data_structures/Trie'
import Stack from '@/components/CodeImplementation/data_structures/Stack'
import Queue from '@/components/CodeImplementation/data_structures/Queue'
import UnionFind from '@/components/CodeImplementation/data_structures/UnionFind'
import UnionFindOptimized from '@/components/CodeImplementation/data_structures/UnionFindOptimized'


import BottomUp from '@/components/CodeImplementation/dynamic_programming/BottomUp'
import Kadane from '@/components/CodeImplementation/dynamic_programming/Kadane'
import TopDown from '@/components/CodeImplementation/dynamic_programming/TopDown'


import BellmanFord from '@/components/CodeImplementation/graph/BellmanFord'
import BfsGraph from '@/components/CodeImplementation/graph/BfsGraph'
import DfsIterativeGraph from '@/components/CodeImplementation/graph/DfsIterativeGraph'
import DfsRecursiveGraph from '@/components/CodeImplementation/graph/DfsRecursiveGraph'
import Dijkstra from '@/components/CodeImplementation/graph/Dijkstra'
import Kahn from '@/components/CodeImplementation/graph/Kahn'
import Prim from '@/components/CodeImplementation/graph/Prim'


import FindNumberOfSubarrays from '@/components/CodeImplementation/hash_map/FindNumberOfSubarrays'
import SlidingWindowUsingHashmap from '@/components/CodeImplementation/hash_map/SlidingWindowUsingHashmap'


import FindTopKElements from '@/components/CodeImplementation/heap/FindTopKElements'


import FastAndSlowPointer from '@/components/CodeImplementation/linked_list/FastandSlowPointer'
import ReverseLinkedList from '@/components/CodeImplementation/linked_list/ReverseLinkedList'


import CreateCopy from '@/components/CodeImplementation/matrix/CreateCopy'
import Diagonals from '@/components/CodeImplementation/matrix/Diagonals'
import RotateTranspose from '@/components/CodeImplementation/matrix/RotateTranspose'


import BogoSort from '@/components/CodeImplementation/sorting_algorithms/BogoSort'
import BubbleSort from '@/components/CodeImplementation/sorting_algorithms/BubbleSort'
import BucketSort from '@/components/CodeImplementation/sorting_algorithms/BucketSort'
import CountingSort from '@/components/CodeImplementation/sorting_algorithms/CountingSort'
import CubeSort from '@/components/CodeImplementation/sorting_algorithms/CubeSort'
import HeapSort from '@/components/CodeImplementation/sorting_algorithms/HeapSort'
import InsertionSort from '@/components/CodeImplementation/sorting_algorithms/InsertionSort'
import MergeSort from '@/components/CodeImplementation/sorting_algorithms/MergeSort'
import PancakeSort from '@/components/CodeImplementation/sorting_algorithms/PancakeSort'
import QuickSort from '@/components/CodeImplementation/sorting_algorithms/QuickSort'
import RadixSort from '@/components/CodeImplementation/sorting_algorithms/RadixSort'
import SelectionSort from '@/components/CodeImplementation/sorting_algorithms/SelectionSort'
import ShellSort from '@/components/CodeImplementation/sorting_algorithms/ShellSort'
import SleepSort from '@/components/CodeImplementation/sorting_algorithms/SleepSort'
import TimSort from '@/components/CodeImplementation/sorting_algorithms/TimSort'
import Kruskal from '@/components/CodeImplementation/graph/Kruskal'


import MonotonicDecreasing from '@/components/CodeImplementation/stack/MonotonicDecreasing'
import MonotonicIncreasing from '@/components/CodeImplementation/stack/MonotonicIncreasing'





export const Route = createFileRoute('/Fundamentals')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <section>
      <PrefixSum />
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
      <MonotonicDecreasing/>

    </section>
  )
}
