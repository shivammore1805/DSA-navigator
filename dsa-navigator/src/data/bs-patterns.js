export const bsPatterns = [
  {
    title: "The Core Pattern",
    description: "Standard binary search for finding an exact value in a sorted array.",
    questions: [
      { id: "bsp1", title: "Standard Binary Search Template", difficulty: "Easy" },
      { id: "bsp2", title: "Binary Search with Duplicates (Left/Right most)", difficulty: "Medium" }
    ]
  },
  {
    title: "Search on Answer",
    description: "Binary search on a range of values (e.g., minimum capacity, maximum distance) rather than an array.",
    questions: [
      { id: "bsp3", title: "Koko Eating Bananas", difficulty: "Medium" },
      { id: "bsp4", title: "Split Array Largest Sum", difficulty: "Hard" },
      { id: "bsp5", title: "Capacity To Ship Packages Within D Days", difficulty: "Medium" }
    ]
  },
  {
    title: "Rotated Arrays",
    description: "Handling arrays that have been shifted by some offset.",
    questions: [
      { id: "bsp6", title: "Search in Rotated Sorted Array", difficulty: "Medium" },
      { id: "bsp7", title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium" }
    ]
  },
  {
    title: "Conceptual Questions",
    description: "Deepening your understanding of Binary Search logic.",
    questions: [
      { id: "bsp8", title: "Why does Binary Search require O(log N)?", difficulty: "Easy" },
      { id: "bsp9", title: "How to handle overflow in (low + high) / 2?", difficulty: "Easy" },
      { id: "bsp10", title: "When to use low < high vs low <= high?", difficulty: "Medium" }
    ]
  }
];
