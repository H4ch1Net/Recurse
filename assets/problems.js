import{n as e}from"./rolldown-runtime.js";var ee=e({challenges:()=>r,default:()=>te,set:()=>t,title:()=>n}),t=`arrays-strings`,n=`Arrays and strings`,r=[{id:`rotate-array`,title:`Rotate an Array`,difficulty:`medium`,pattern:`In-place reversal`,topic:`swe-arrays-strings`,tags:[`array`,`in-place`,`reversal`],prompt:"Given an array `nums` and a non-negative integer `k`, rotate the array to the right by `k` steps: each item moves `k` places toward the end, and items that fall off the end wrap around to the front.\n\nModify `nums` in place using O(1) extra space, then return `nums` so the tests can check it.",examples:[{input:`nums = [1, 2, 3, 4, 5, 6, 7], k = 3`,output:`[5, 6, 7, 1, 2, 3, 4]`,explain:`The last three items wrap around to the front.`},{input:`nums = [1, 2], k = 3`,output:`[2, 1]`,explain:`Rotating by 3 is the same as rotating by 3 % 2 = 1.`}],constraints:[`1 <= nums.length <= 10^5`,`0 <= k <= 10^9`,`Use O(1) extra space`],function:{javascript:`rotate`,python:`rotate`},params:[`nums`,`k`],starter:{javascript:`function rotate(nums, k) {
  // your code here: rotate nums in place
  return nums
}
`,python:`def rotate(nums, k):
    # your code here: rotate nums in place
    return nums
`},tests:[{args:[[1,2,3,4,5,6,7],3],expected:[5,6,7,1,2,3,4]},{args:[[-1,-100,3,99],2],expected:[3,99,-1,-100]},{args:[[1,2],3],expected:[2,1]},{args:[[1],5],expected:[1],hidden:!0},{args:[[1,2,3],0],expected:[1,2,3],hidden:!0},{args:[[1,2,3,4,5,6],6],expected:[1,2,3,4,5,6],hidden:!0},{args:[[1,2,3,4,5,6],8],expected:[5,6,1,2,3,4],hidden:!0}],compare:`exact`,hints:[`Rotating by n leaves the array unchanged, so only k % n matters.`,`Reversing the whole array puts the last k items at the front, but backward.`,`Reverse everything, then reverse the first k items, then reverse the remaining n - k items.`],solution:{javascript:`function rotate(nums, k) {
  const n = nums.length
  k %= n
  const reverse = (lo, hi) => {
    while (lo < hi) {
      const tmp = nums[lo]
      nums[lo] = nums[hi]
      nums[hi] = tmp
      lo++
      hi--
    }
  }
  reverse(0, n - 1)
  reverse(0, k - 1)
  reverse(k, n - 1)
  return nums
}
`,python:`def rotate(nums, k):
    n = len(nums)
    k %= n

    def reverse(lo, hi):
        while lo < hi:
            nums[lo], nums[hi] = nums[hi], nums[lo]
            lo += 1
            hi -= 1

    reverse(0, n - 1)
    reverse(0, k - 1)
    reverse(k, n - 1)
    return nums
`},explanation:`Reduce k with k % n. Reversing the whole array moves the last k items to the front in reverse order; reversing the first k items and the last n - k items separately restores the order inside each block. Every item is swapped a constant number of times.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`product-except-self`,title:`Product of Array Except Self`,difficulty:`medium`,pattern:`Prefix and suffix products`,topic:`swe-arrays-strings`,tags:[`array`,`prefix sums`],prompt:"Given an integer array `nums`, return an array `answer` where `answer[i]` is the product of every item in `nums` except `nums[i]`.\n\nSolve it in O(n) time without using division. Every product fits in a 32-bit integer.",examples:[{input:`nums = [1, 2, 3, 4]`,output:`[24, 12, 8, 6]`,explain:`answer[1] = 1 * 3 * 4 = 12`},{input:`nums = [2, 3, 0, 4]`,output:`[0, 0, 24, 0]`,explain:`Only the position of the zero skips the zero.`}],constraints:[`2 <= nums.length <= 10^5`,`-30 <= nums[i] <= 30`,`Do not use division`],function:{javascript:`productExceptSelf`,python:`product_except_self`},params:[`nums`],starter:{javascript:`function productExceptSelf(nums) {
  // your code here
}
`,python:`def product_except_self(nums):
    # your code here
    pass
`},tests:[{args:[[1,2,3,4]],expected:[24,12,8,6]},{args:[[2,3,0,4]],expected:[0,0,24,0]},{args:[[-1,2,-3,4]],expected:[-24,12,-8,6]},{args:[[7,3]],expected:[3,7],hidden:!0},{args:[[0,0,5]],expected:[0,0,0],hidden:!0},{args:[[1,1,1,1,1]],expected:[1,1,1,1,1],hidden:!0},{args:[[-2,-3]],expected:[-3,-2],hidden:!0},{args:[[5,2,0,3]],expected:[0,0,30,0],hidden:!0}],compare:`exact`,hints:[`The product of everything except nums[i] is (the product of the items to its left) times (the product of the items to its right).`,`Fill the answer array with left products in one pass from the start.`,`Walk back from the end with one running right product and multiply it into each answer.`],solution:{javascript:`function productExceptSelf(nums) {
  const n = nums.length
  const answer = new Array(n).fill(1)
  for (let i = 1; i < n; i++) {
    answer[i] = answer[i - 1] * nums[i - 1]
  }
  let right = 1
  for (let i = n - 1; i >= 0; i--) {
    answer[i] *= right
    right *= nums[i]
  }
  return answer
}
`,python:`def product_except_self(nums):
    n = len(nums)
    answer = [1] * n
    for i in range(1, n):
        answer[i] = answer[i - 1] * nums[i - 1]
    right = 1
    for i in range(n - 1, -1, -1):
        answer[i] *= right
        right *= nums[i]
    return answer
`},explanation:`The first pass stores in answer[i] the product of everything left of i. The second pass walks from the right with a running product of everything right of i and multiplies it in. No division is needed, so zeros are handled naturally.`,complexity:{time:`O(n)`,space:`O(1) extra besides the output array`}},{id:`longest-common-prefix`,title:`Longest Common Prefix`,difficulty:`easy`,pattern:`Column-by-column scan`,topic:`swe-arrays-strings`,tags:[`string`],prompt:"Given a list of strings `words`, return the longest string that every word starts with. If the words share no common prefix, return an empty string.",examples:[{input:`words = ["flower", "flow", "flight"]`,output:`"fl"`,explain:`All three start with "fl", but the third letters differ.`},{input:`words = ["dog", "racecar", "car"]`,output:`""`,explain:`The first letters already differ.`}],constraints:[`1 <= words.length <= 200`,`0 <= words[i].length <= 200`,`Words contain lowercase English letters`],function:{javascript:`longestCommonPrefix`,python:`longest_common_prefix`},params:[`words`],starter:{javascript:`function longestCommonPrefix(words) {
  // your code here
}
`,python:`def longest_common_prefix(words):
    # your code here
    pass
`},tests:[{args:[[`flower`,`flow`,`flight`]],expected:`fl`},{args:[[`dog`,`racecar`,`car`]],expected:``},{args:[[`alone`]],expected:`alone`},{args:[[``,`abc`]],expected:``,hidden:!0},{args:[[`same`,`same`,`same`]],expected:`same`,hidden:!0},{args:[[`ab`,`a`]],expected:`a`,hidden:!0},{args:[[`interview`,`internet`,`interval`,`internal`]],expected:`inter`,hidden:!0},{args:[[`abc`,`abd`,`ab`]],expected:`ab`,hidden:!0}],compare:`exact`,hints:[`Compare the words one column (character position) at a time, using the first word as the reference.`,`Stop at the first column where some word has a different character or has already ended.`,`Check the word's length before you read the character, so you never index past the end of a short word.`],solution:{javascript:`function longestCommonPrefix(words) {
  const first = words[0]
  for (let i = 0; i < first.length; i++) {
    for (let j = 1; j < words.length; j++) {
      const w = words[j]
      if (i === w.length || w[i] !== first[i]) return first.slice(0, i)
    }
  }
  return first
}
`,python:`def longest_common_prefix(words):
    first = words[0]
    for i in range(len(first)):
        for w in words[1:]:
            if i == len(w) or w[i] != first[i]:
                return first[:i]
    return first
`},explanation:`Scan column by column against the first word. The prefix ends at the first column where any word disagrees or runs out of characters. If no column fails, the whole first word is the prefix.`,complexity:{time:`O(S), where S is the total number of characters`,space:`O(1) extra besides the output`}},{id:`string-compression`,title:`String Compression`,difficulty:`easy`,pattern:`Run scanning and string building`,topic:`swe-arrays-strings`,tags:[`string`,`two pointers`],prompt:'Compress a string by replacing each run of the same character with the character followed by the length of the run, so `"aabcccccaaa"` becomes `"a2b1c5a3"`.\n\nIf the compressed string is not strictly shorter than the original, return the original string instead. Letters are case-sensitive.',examples:[{input:`s = "aabcccccaaa"`,output:`"a2b1c5a3"`,explain:`Runs: aa, b, ccccc, aaa.`},{input:`s = "abc"`,output:`"abc"`,explain:`"a1b1c1" is longer, so return the original.`}],constraints:[`0 <= s.length <= 10^4`,`s contains only English letters`],function:{javascript:`compress`,python:`compress`},params:[`s`],starter:{javascript:`function compress(s) {
  // your code here
}
`,python:`def compress(s):
    # your code here
    pass
`},tests:[{args:[`aabcccccaaa`],expected:`a2b1c5a3`},{args:[`abc`],expected:`abc`},{args:[``],expected:``},{args:[`aaaaaaaaaaaa`],expected:`a12`,hidden:!0},{args:[`aabb`],expected:`aabb`,hidden:!0},{args:[`aaabbb`],expected:`a3b3`,hidden:!0},{args:[`AAAaaa`],expected:`A3a3`,hidden:!0},{args:[`x`],expected:`x`,hidden:!0}],compare:`exact`,hints:[`Find each run with two indexes: i marks its start and j moves forward while the character matches.`,`Collect the pieces in a list and join once at the end; repeated += can be quadratic.`,`Compare lengths at the end and return the original on a tie.`],solution:{javascript:`function compress(s) {
  const parts = []
  let i = 0
  while (i < s.length) {
    let j = i
    while (j < s.length && s[j] === s[i]) j++
    parts.push(s[i], String(j - i))
    i = j
  }
  const out = parts.join('')
  return out.length < s.length ? out : s
}
`,python:`def compress(s):
    parts = []
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        parts.append(s[i])
        parts.append(str(j - i))
        i = j
    out = "".join(parts)
    return out if len(out) < len(s) else s
`},explanation:`Walk the string run by run: j advances past every copy of s[i], so j - i is the run length. Each character is visited once, and the parts are joined once at the end. Multi-digit counts such as 12 work because str() writes the whole number.`,complexity:{time:`O(n)`,space:`O(n) for the output`}},{id:`almost-palindrome`,title:`Palindrome After One Deletion`,difficulty:`medium`,pattern:`Two pointers with one skip`,topic:`swe-arrays-strings`,tags:[`string`,`two pointers`,`greedy`],prompt:"Given a string `s`, return `true` if it is already a palindrome or can become one by deleting at most one character. Otherwise return `false`.",examples:[{input:`s = "abca"`,output:`true`,explain:`Delete 'c' to get "aba" (deleting 'b' also works).`},{input:`s = "abc"`,output:`false`,explain:`No single deletion makes it read the same both ways.`}],constraints:[`1 <= s.length <= 10^5`,`s contains lowercase English letters`],function:{javascript:`canBePalindrome`,python:`can_be_palindrome`},params:[`s`],starter:{javascript:`function canBePalindrome(s) {
  // your code here
}
`,python:`def can_be_palindrome(s):
    # your code here
    pass
`},tests:[{args:[`aba`],expected:!0},{args:[`abca`],expected:!0},{args:[`abc`],expected:!1},{args:[`a`],expected:!0,hidden:!0},{args:[`abbab`],expected:!0,hidden:!0},{args:[`babba`],expected:!0,hidden:!0},{args:[`abxcyba`],expected:!1,hidden:!0},{args:[`deeee`],expected:!0,hidden:!0},{args:[`ebcbbececabbacecbbcbe`],expected:!0,hidden:!0}],compare:`exact`,hints:[`Walk two indexes inward from both ends while the characters match.`,`At the first mismatch, one of those two characters must go, and you cannot tell which. Try both.`,`Each try is a plain palindrome check on the remaining range, so the total work stays O(n).`],solution:{javascript:`function canBePalindrome(s) {
  const isPal = (lo, hi) => {
    while (lo < hi) {
      if (s[lo] !== s[hi]) return false
      lo++
      hi--
    }
    return true
  }
  let lo = 0
  let hi = s.length - 1
  while (lo < hi) {
    if (s[lo] !== s[hi]) return isPal(lo + 1, hi) || isPal(lo, hi - 1)
    lo++
    hi--
  }
  return true
}
`,python:`def can_be_palindrome(s):
    def is_pal(lo, hi):
        while lo < hi:
            if s[lo] != s[hi]:
                return False
            lo += 1
            hi -= 1
        return True

    lo, hi = 0, len(s) - 1
    while lo < hi:
        if s[lo] != s[hi]:
            return is_pal(lo + 1, hi) or is_pal(lo, hi - 1)
        lo += 1
        hi -= 1
    return True
`},explanation:`Match characters from both ends. Everything outside the first mismatch already pairs up, so the only question is which of the two mismatched characters to delete. Check the range without the left one and the range without the right one; if either is a palindrome, the answer is true. Trying only one side fails on inputs like "abbab".`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`pivot-index`,title:`Balance Point Index`,difficulty:`easy`,pattern:`Prefix sums`,topic:`swe-arrays-strings`,tags:[`array`,`prefix sums`],prompt:"Given an integer array `nums`, return the leftmost index where the sum of all items strictly to its left equals the sum of all items strictly to its right. Missing items count as 0, so index 0 has a left sum of 0 and the last index has a right sum of 0.\n\nIf no such index exists, return `-1`.",examples:[{input:`nums = [1, 7, 3, 6, 5, 6]`,output:`3`,explain:`1 + 7 + 3 = 11 on the left and 5 + 6 = 11 on the right.`},{input:`nums = [2, 1, -1]`,output:`0`,explain:`The left sum is 0 and the right sum is 1 + (-1) = 0.`}],constraints:[`1 <= nums.length <= 10^4`,`-1000 <= nums[i] <= 1000`],function:{javascript:`pivotIndex`,python:`pivot_index`},params:[`nums`],starter:{javascript:`function pivotIndex(nums) {
  // your code here
}
`,python:`def pivot_index(nums):
    # your code here
    pass
`},tests:[{args:[[1,7,3,6,5,6]],expected:3},{args:[[1,2,3]],expected:-1},{args:[[2,1,-1]],expected:0},{args:[[5]],expected:0,hidden:!0},{args:[[0,0,0]],expected:0,hidden:!0},{args:[[1,2,1]],expected:1,hidden:!0},{args:[[-1,-1,-1,-1,-1,0]],expected:2,hidden:!0},{args:[[1,-1,2]],expected:2,hidden:!0}],compare:`exact`,hints:[`Recomputing both sides from scratch for every index is O(n^2).`,`If you know the total and the running sum of everything to the left, the right sum follows by subtraction.`,`right = total - left - nums[i]. Check the condition before adding nums[i] to left.`],solution:{javascript:`function pivotIndex(nums) {
  const total = nums.reduce((a, b) => a + b, 0)
  let left = 0
  for (let i = 0; i < nums.length; i++) {
    if (left === total - left - nums[i]) return i
    left += nums[i]
  }
  return -1
}
`,python:`def pivot_index(nums):
    total = sum(nums)
    left = 0
    for i, x in enumerate(nums):
        if left == total - left - x:
            return i
        left += x
    return -1
`},explanation:`Compute the total once. Walking left to right, keep the sum of the items already passed; the right sum is whatever remains after removing the left sum and the current item. The first index where they match is the answer.`,complexity:{time:`O(n)`,space:`O(1)`}}],te={set:t,title:n,challenges:r},ne=e({challenges:()=>o,default:()=>re,set:()=>i,title:()=>a}),i=`backtracking`,a=`Recursion and backtracking`,o=[{id:`subsets`,title:`Subsets`,difficulty:`medium`,pattern:`Backtracking`,topic:`swe-recursion-backtracking`,tags:[`array`,`backtracking`,`recursion`],prompt:`Given a list of **distinct** integers \`nums\`, return every possible subset of it (the power set), including the empty subset and the whole list.

No subset may appear twice. You may return the subsets in any order, and the numbers inside each subset in any order.`,examples:[{input:`nums = [1, 2, 3]`,output:`[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]`,explain:`Each of the 3 numbers is either in or out, so there are 2^3 = 8 subsets.`},{input:`nums = [0]`,output:`[[], [0]]`}],constraints:[`0 <= nums.length <= 10`,`-10 <= nums[i] <= 10`,`All values in nums are distinct`],function:{javascript:`subsets`,python:`subsets`},params:[`nums`],starter:{javascript:`function subsets(nums) {
  // your code here
}
`,python:`def subsets(nums):
    # your code here
    pass
`},tests:[{args:[[1,2,3]],expected:[[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]]},{args:[[0]],expected:[[],[0]]},{args:[[5,-1]],expected:[[],[5],[-1],[5,-1]]},{args:[[]],expected:[[]],hidden:!0},{args:[[1,2,3,4]],expected:[[],[1],[2],[3],[4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4],[1,2,3],[1,2,4],[1,3,4],[2,3,4],[1,2,3,4]],hidden:!0},{args:[[-3,7,0,2,9]],expected:[[],[-3],[7],[0],[2],[9],[-3,7],[-3,0],[-3,2],[-3,9],[7,0],[7,2],[7,9],[0,2],[0,9],[2,9],[-3,7,0],[-3,7,2],[-3,7,9],[-3,0,2],[-3,0,9],[-3,2,9],[7,0,2],[7,0,9],[7,2,9],[0,2,9],[-3,7,0,2],[-3,7,0,9],[-3,7,2,9],[-3,0,2,9],[7,0,2,9],[-3,7,0,2,9]],hidden:!0}],compare:`unordered-deep`,hints:[`Each number is either in a subset or not: two choices per number, so 2^n subsets in total.`,`Backtrack with a start index. Record a copy of the path at every call, then for each i from start onward: append nums[i], recurse with i + 1, pop.`,`Record a copy of the path (path[:] in Python, [...path] in JavaScript), not the path list itself, or every entry ends up empty.`],solution:{javascript:`function subsets(nums) {
  const result = []
  const path = []
  function backtrack(start) {
    result.push([...path])
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i])
      backtrack(i + 1)
      path.pop()
    }
  }
  backtrack(0)
  return result
}
`,python:`def subsets(nums):
    result, path = [], []

    def backtrack(start):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return result
`},explanation:`Backtracking over a take-or-skip decision tree. Every call records a copy of the current path, then extends it with each later item in turn and undoes the choice afterwards, so each subset is built exactly once, in increasing index order. An iterative alternative starts from [[]] and, for each number, adds a copy of every existing subset with that number appended.`,complexity:{time:`O(n * 2^n)`,space:`O(n) besides the output`}},{id:`permutations`,title:`Permutations`,difficulty:`medium`,pattern:`Backtracking`,topic:`swe-recursion-backtracking`,tags:[`array`,`backtracking`,`recursion`],prompt:`Given a list of **distinct** integers \`nums\`, return every possible ordering (permutation) of all its values.

You may return the permutations in any order.`,examples:[{input:`nums = [1, 2, 3]`,output:`[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]`,explain:`3 choices for the first slot, 2 for the second, 1 for the last: 3! = 6.`},{input:`nums = [0, 1]`,output:`[[0, 1], [1, 0]]`}],constraints:[`1 <= nums.length <= 6`,`-10 <= nums[i] <= 10`,`All values in nums are distinct`],function:{javascript:`permute`,python:`permute`},params:[`nums`],starter:{javascript:`function permute(nums) {
  // your code here
}
`,python:`def permute(nums):
    # your code here
    pass
`},tests:[{args:[[1,2,3]],expected:[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]},{args:[[0,1]],expected:[[0,1],[1,0]]},{args:[[1]],expected:[[1]]},{args:[[-1,2,0]],expected:[[-1,2,0],[-1,0,2],[2,-1,0],[2,0,-1],[0,-1,2],[0,2,-1]],hidden:!0},{args:[[4,-2,7,0]],expected:[[4,-2,7,0],[4,-2,0,7],[4,7,-2,0],[4,7,0,-2],[4,0,-2,7],[4,0,7,-2],[-2,4,7,0],[-2,4,0,7],[-2,7,4,0],[-2,7,0,4],[-2,0,4,7],[-2,0,7,4],[7,4,-2,0],[7,4,0,-2],[7,-2,4,0],[7,-2,0,4],[7,0,4,-2],[7,0,-2,4],[0,4,-2,7],[0,4,7,-2],[0,-2,4,7],[0,-2,7,4],[0,7,4,-2],[0,7,-2,4]],hidden:!0}],compare:`unordered`,hints:[`Order matters here, so a start index is not enough: any value not used yet can fill the next slot.`,`Keep a used array (or a set). In the loop, skip used values; otherwise mark it, append it, recurse, then pop it and unmark it.`,`Record a copy of the path when its length equals the length of nums.`],solution:{javascript:`function permute(nums) {
  const result = []
  const path = []
  const used = new Array(nums.length).fill(false)
  function backtrack() {
    if (path.length === nums.length) {
      result.push([...path])
      return
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue
      used[i] = true
      path.push(nums[i])
      backtrack()
      path.pop()
      used[i] = false
    }
  }
  backtrack()
  return result
}
`,python:`def permute(nums):
    result, path = [], []
    used = [False] * len(nums)

    def backtrack():
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return result
`},explanation:`Backtracking where every unused value is a candidate for the next position. A used array tracks which values are already in the path; both the path and the used flag are undone after each recursive call. Complete paths of length n are copied into the result. Swapping values in place is an equally good alternative that avoids the used array.`,complexity:{time:`O(n * n!)`,space:`O(n) besides the output`}},{id:`combination-sum`,title:`Combination Sum`,difficulty:`medium`,pattern:`Backtracking with pruning`,topic:`swe-recursion-backtracking`,tags:[`array`,`backtracking`,`pruning`],prompt:"Given a list of **distinct** positive integers `candidates` and a positive integer `target`, return every unique combination of candidates that adds up to `target`. Each candidate may be used **any number of times**.\n\nTwo combinations are the same if they use each value the same number of times, so `[2, 2, 3]` and `[3, 2, 2]` count as one. Return the combinations in any order, with the values inside each in any order. If nothing works, return an empty list.",examples:[{input:`candidates = [2, 3, 6, 7], target = 7`,output:`[[2, 2, 3], [7]]`,explain:`2 + 2 + 3 = 7 and 7 = 7. No other combination works.`},{input:`candidates = [2, 3, 5], target = 8`,output:`[[2, 2, 2, 2], [2, 3, 3], [3, 5]]`},{input:`candidates = [2], target = 1`,output:`[]`}],constraints:[`1 <= candidates.length <= 20`,`1 <= candidates[i] <= 40, all distinct`,`1 <= target <= 40`],function:{javascript:`combinationSum`,python:`combination_sum`},params:[`candidates`,`target`],starter:{javascript:`function combinationSum(candidates, target) {
  // your code here
}
`,python:`def combination_sum(candidates, target):
    # your code here
    pass
`},tests:[{args:[[2,3,6,7],7],expected:[[2,2,3],[7]]},{args:[[2,3,5],8],expected:[[2,2,2,2],[2,3,3],[3,5]]},{args:[[2],1],expected:[]},{args:[[1],3],expected:[[1,1,1]],hidden:!0},{args:[[8,7,4,3],11],expected:[[3,4,4],[3,8],[4,7]],hidden:!0},{args:[[5,10],3],expected:[],hidden:!0},{args:[[7,3,2],18],expected:[[2,2,2,2,2,2,2,2,2],[2,2,2,2,2,2,3,3],[2,2,2,2,3,7],[2,2,2,3,3,3,3],[2,2,7,7],[2,3,3,3,7],[3,3,3,3,3,3]],hidden:!0},{args:[[3,4,5],1],expected:[],hidden:!0}],compare:`unordered-deep`,hints:[`Use a start index so each combination is only built in one order. That is what stops [3, 2, 2] from repeating [2, 2, 3].`,`After choosing candidates[i], recurse with the same i (not i + 1) so it can be picked again. Record the path when the remaining target is 0.`,`Sort the candidates first; then you can break out of the loop as soon as a candidate is bigger than what remains.`],solution:{javascript:`function combinationSum(candidates, target) {
  const nums = [...candidates].sort((a, b) => a - b)
  const result = []
  const path = []
  function backtrack(start, remaining) {
    if (remaining === 0) {
      result.push([...path])
      return
    }
    for (let i = start; i < nums.length; i++) {
      if (nums[i] > remaining) break
      path.push(nums[i])
      backtrack(i, remaining - nums[i])
      path.pop()
    }
  }
  backtrack(0, target)
  return result
}
`,python:`def combination_sum(candidates, target):
    nums = sorted(candidates)
    result, path = [], []

    def backtrack(start, remaining):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(nums)):
            if nums[i] > remaining:
                break
            path.append(nums[i])
            backtrack(i, remaining - nums[i])
            path.pop()

    backtrack(0, target)
    return result
`},explanation:`Backtracking with a start index and reuse. Sorting lets the loop stop as soon as a candidate exceeds the remaining target, because all later candidates are larger. Recursing with i (not i + 1) allows the same value again, and never moving back below i keeps each combination in nondecreasing order, so no combination is produced twice.`,complexity:{time:`O(n^(T/m + 1)) in the worst case, for target T and smallest candidate m`,space:`O(T/m) for the recursion and the path`}},{id:`generate-parentheses`,title:`Generate Parentheses`,difficulty:`medium`,pattern:`Backtracking with pruning`,topic:`swe-recursion-backtracking`,tags:[`string`,`backtracking`,`pruning`],prompt:"Given an integer `n`, return every string of `n` opening and `n` closing parentheses that is **balanced**: reading left to right, the number of `)` never exceeds the number of `(`, and the totals are equal at the end.\n\nReturn the strings in any order.",examples:[{input:`n = 3`,output:`["((()))", "(()())", "(())()", "()(())", "()()()"]`},{input:`n = 1`,output:`["()"]`}],constraints:[`1 <= n <= 8`],function:{javascript:`generateParenthesis`,python:`generate_parenthesis`},params:[`n`],starter:{javascript:`function generateParenthesis(n) {
  // your code here
}
`,python:`def generate_parenthesis(n):
    # your code here
    pass
`},tests:[{args:[3],expected:[`((()))`,`(()())`,`(())()`,`()(())`,`()()()`]},{args:[1],expected:[`()`]},{args:[2],expected:[`(())`,`()()`]},{args:[4],expected:[`(((())))`,`((()()))`,`((())())`,`((()))()`,`(()(()))`,`(()()())`,`(()())()`,`(())(())`,`(())()()`,`()((()))`,`()(()())`,`()(())()`,`()()(())`,`()()()()`],hidden:!0},{args:[5],expected:`((((())))).(((()()))).(((())())).(((()))()).(((())))().((()(()))).((()()())).((()())()).((()()))().((())(())).((())()()).((())())().((()))(()).((()))()().(()((()))).(()(()())).(()(())()).(()(()))().(()()(())).(()()()()).(()()())().(()())(()).(()())()().(())((())).(())(()()).(())(())().(())()(()).(())()()().()(((()))).()((()())).()((())()).()((()))().()(()(())).()(()()()).()(()())().()(())(()).()(())()().()()((())).()()(()()).()()(())().()()()(()).()()()()()`.split(`.`),hidden:!0}],compare:`unordered`,hints:[`Build the string one character at a time and keep counts of how many ( and ) you have used.`,`You may add ( while opened < n, and ) only while closed < opened. Any other prefix can never become balanced.`,`When the string reaches length 2n it is complete: add it to the result.`],solution:{javascript:`function generateParenthesis(n) {
  const result = []
  function backtrack(s, opened, closed) {
    if (s.length === 2 * n) {
      result.push(s)
      return
    }
    if (opened < n) backtrack(s + '(', opened + 1, closed)
    if (closed < opened) backtrack(s + ')', opened, closed + 1)
  }
  backtrack('', 0, 0)
  return result
}
`,python:`def generate_parenthesis(n):
    result = []

    def backtrack(path, opened, closed):
        if len(path) == 2 * n:
            result.append("".join(path))
            return
        if opened < n:
            path.append("(")
            backtrack(path, opened + 1, closed)
            path.pop()
        if closed < opened:
            path.append(")")
            backtrack(path, opened, closed + 1)
            path.pop()

    backtrack([], 0, 0)
    return result
`},explanation:`Backtracking with two pruning rules instead of generating all 2^(2n) strings and filtering. An opening parenthesis is allowed while fewer than n are used, and a closing one only while it has an unmatched opening parenthesis to close. Every branch that survives these rules ends in a valid string, so no work is wasted on dead ends. The JavaScript version passes new strings down, so it needs no un-choose step.`,complexity:{time:`O(4^n / sqrt(n))`,space:`O(n) besides the output`}},{id:`word-search`,title:`Word Search`,difficulty:`medium`,pattern:`Backtracking on a grid`,topic:`swe-recursion-backtracking`,tags:[`matrix`,`backtracking`,`depth-first search`],prompt:"Given a grid of letters `board` and a string `word`, return `true` if the word can be spelled by a path of cells, starting anywhere and moving one step up, down, left or right at a time. A cell may be used at most once in the same path.\n\nReturn `True` or `False` in Python.",examples:[{input:`board = [["C","A","T"],["X","R","S"],["M","A","P"]], word = "CARS"`,output:`true`,explain:`C (row 0) to A (row 0) to R (row 1, middle) to S (row 1, right).`},{input:`same board, word = "CAC"`,output:`false`,explain:`The only C would have to be used twice.`}],constraints:[`1 <= rows, cols <= 6`,`1 <= word.length <= 15`,`board and word contain only English letters`],function:{javascript:`exist`,python:`exist`},params:[`board`,`word`],starter:{javascript:`function exist(board, word) {
  // your code here
}
`,python:`def exist(board, word):
    # your code here
    pass
`},tests:[{args:[[[`C`,`A`,`T`],[`X`,`R`,`S`],[`M`,`A`,`P`]],`CARS`],expected:!0},{args:[[[`C`,`A`,`T`],[`X`,`R`,`S`],[`M`,`A`,`P`]],`CAC`],expected:!1},{args:[[[`A`]],`A`],expected:!0},{args:[[[`T`,`O`,`O`]],`OOT`],expected:!0,hidden:!0},{args:[[[`a`,`a`]],`aaa`],expected:!1,hidden:!0},{args:[[[`S`,`T`,`A`,`R`],[`P`,`O`,`O`,`L`],[`E`,`N`,`D`,`S`]],`STOOL`],expected:!0,hidden:!0},{args:[[[`S`,`T`,`A`,`R`],[`P`,`O`,`O`,`L`],[`E`,`N`,`D`,`S`]],`LOOP`],expected:!0,hidden:!0},{args:[[[`S`,`T`,`A`,`R`],[`P`,`O`,`O`,`L`],[`E`,`N`,`D`,`S`]],`STARS`],expected:!1,hidden:!0},{args:[[[`S`,`T`,`A`,`R`],[`P`,`O`,`O`,`L`],[`E`,`N`,`D`,`S`]],`TOOT`],expected:!1,hidden:!0},{args:[[[`A`,`B`]],`ABA`],expected:!1,hidden:!0}],compare:`exact`,hints:[`Try every cell as a starting point and run a depth-first search that matches one letter per step.`,`dfs(r, c, k) fails if (r, c) is off the grid or board[r][c] differs from word[k], and succeeds once k reaches the word length. Otherwise try the four neighbors with k + 1.`,`Mark the cell (for example with '#') before exploring its neighbors and put the letter back afterwards, so a failed path does not block a later one.`],solution:{javascript:`function exist(board, word) {
  const rows = board.length
  const cols = board[0].length
  function dfs(r, c, k) {
    if (k === word.length) return true
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[k]) return false
    const saved = board[r][c]
    board[r][c] = '#'
    const found = dfs(r + 1, c, k + 1) || dfs(r - 1, c, k + 1) ||
      dfs(r, c + 1, k + 1) || dfs(r, c - 1, k + 1)
    board[r][c] = saved
    return found
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true
    }
  }
  return false
}
`,python:`def exist(board, word):
    rows, cols = len(board), len(board[0])

    def dfs(r, c, k):
        if k == len(word):
            return True
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[k]:
            return False
        saved = board[r][c]
        board[r][c] = "#"
        found = (dfs(r + 1, c, k + 1) or dfs(r - 1, c, k + 1) or
                 dfs(r, c + 1, k + 1) or dfs(r, c - 1, k + 1))
        board[r][c] = saved
        return found

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False
`},explanation:`Depth-first backtracking from every starting cell. Each step must match the next letter; the current cell is marked with '#' while it is on the path (the mismatch test then rejects it automatically) and restored afterwards, so other paths can use it. The search stops at the first complete match.`,complexity:{time:`O(R * C * 3^L) for an R x C board and a word of length L`,space:`O(L) for the recursion`}},{id:`letter-combinations-phone`,title:`Phone Keypad Letter Combinations`,difficulty:`medium`,pattern:`Backtracking, one choice per position`,topic:`swe-recursion-backtracking`,tags:[`backtracking`,`string`,`recursion`],prompt:"On a phone keypad each digit from 2 to 9 stands for some letters: 2 = abc, 3 = def, 4 = ghi, 5 = jkl, 6 = mno, 7 = pqrs, 8 = tuv, 9 = wxyz. Given a string `digits`, return every string you can spell by picking one letter for each digit, in any order. If `digits` is empty, return an empty list.",examples:[{input:`digits = "23"`,output:`["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]`,explain:`Three choices for 2 times three choices for 3 gives 9 strings.`},{input:`digits = "7"`,output:`["p", "q", "r", "s"]`}],constraints:[`0 <= digits.length <= 4`,`Each digit is from 2 to 9`],function:{javascript:`letterCombinations`,python:`letter_combinations`},params:[`digits`],starter:{javascript:`function letterCombinations(digits) {
  // your code here
}
`,python:`def letter_combinations(digits):
    # your code here
    pass
`},tests:[{args:[`23`],expected:[`ad`,`ae`,`af`,`bd`,`be`,`bf`,`cd`,`ce`,`cf`]},{args:[`7`],expected:[`p`,`q`,`r`,`s`]},{args:[``],expected:[],hidden:!0},{args:[`79`],expected:[`pw`,`px`,`py`,`pz`,`qw`,`qx`,`qy`,`qz`,`rw`,`rx`,`ry`,`rz`,`sw`,`sx`,`sy`,`sz`],hidden:!0},{args:[`222`],expected:`aaa.aab.aac.aba.abb.abc.aca.acb.acc.baa.bab.bac.bba.bbb.bbc.bca.bcb.bcc.caa.cab.cac.cba.cbb.cbc.cca.ccb.ccc`.split(`.`),hidden:!0},{args:[`468`],expected:`gmt.gmu.gmv.gnt.gnu.gnv.got.gou.gov.hmt.hmu.hmv.hnt.hnu.hnv.hot.hou.hov.imt.imu.imv.int.inu.inv.iot.iou.iov`.split(`.`),hidden:!0},{args:[`9273`],expected:`wapd.wape.wapf.waqd.waqe.waqf.ward.ware.warf.wasd.wase.wasf.wbpd.wbpe.wbpf.wbqd.wbqe.wbqf.wbrd.wbre.wbrf.wbsd.wbse.wbsf.wcpd.wcpe.wcpf.wcqd.wcqe.wcqf.wcrd.wcre.wcrf.wcsd.wcse.wcsf.xapd.xape.xapf.xaqd.xaqe.xaqf.xard.xare.xarf.xasd.xase.xasf.xbpd.xbpe.xbpf.xbqd.xbqe.xbqf.xbrd.xbre.xbrf.xbsd.xbse.xbsf.xcpd.xcpe.xcpf.xcqd.xcqe.xcqf.xcrd.xcre.xcrf.xcsd.xcse.xcsf.yapd.yape.yapf.yaqd.yaqe.yaqf.yard.yare.yarf.yasd.yase.yasf.ybpd.ybpe.ybpf.ybqd.ybqe.ybqf.ybrd.ybre.ybrf.ybsd.ybse.ybsf.ycpd.ycpe.ycpf.ycqd.ycqe.ycqf.ycrd.ycre.ycrf.ycsd.ycse.ycsf.zapd.zape.zapf.zaqd.zaqe.zaqf.zard.zare.zarf.zasd.zase.zasf.zbpd.zbpe.zbpf.zbqd.zbqe.zbqf.zbrd.zbre.zbrf.zbsd.zbse.zbsf.zcpd.zcpe.zcpf.zcqd.zcqe.zcqf.zcrd.zcre.zcrf.zcsd.zcse.zcsf`.split(`.`),hidden:!0}],compare:`unordered`,hints:[`Build the string one digit at a time. At position i you choose one of that digit's letters, then move on to position i + 1.`,`Write a recursive helper that takes the index and the letters chosen so far. When the index reaches the end, add the finished string to the answer.`,`Handle the empty input up front: without that check, the recursion would add one empty string.`],solution:{javascript:`function letterCombinations(digits) {
  const keys = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' }
  if (digits.length === 0) return []
  const out = []
  const path = []
  const choose = (i) => {
    if (i === digits.length) {
      out.push(path.join(''))
      return
    }
    for (const letter of keys[digits[i]]) {
      path.push(letter) // choose
      choose(i + 1) // explore
      path.pop() // undo
    }
  }
  choose(0)
  return out
}
`,python:`def letter_combinations(digits):
    keys = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl",
            "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
    if not digits:
        return []
    out = []
    path = []

    def choose(i):
        if i == len(digits):
            out.append("".join(path))
            return
        for letter in keys[digits[i]]:
            path.append(letter)         # choose
            choose(i + 1)               # explore
            path.pop()                  # undo

    choose(0)
    return out
`},explanation:`This is the plainest backtracking shape: one decision per position, each with a few options, and a complete answer at the bottom of the recursion. The choose, explore, undo rhythm reuses one path list instead of copying strings at every level. There are up to 4^n results of length n, so the output size dominates the running time. An iterative version that extends a list of partial strings digit by digit is equally good.`,complexity:{time:`O(4^n * n) for n digits`,space:`O(n) recursion, besides the output`}}],re={set:i,title:a,challenges:o},ie=e({challenges:()=>l,default:()=>ae,set:()=>s,title:()=>c}),s=`binary-search`,c=`Binary search`,l=[{id:`classic-binary-search`,title:`Binary Search`,difficulty:`easy`,pattern:`Inclusive binary search`,topic:`swe-binary-search`,tags:[`array`,`binary search`],prompt:"Given an array of distinct integers `nums` sorted in ascending order and a `target`, return the index of `target` in `nums`, or `-1` if it is not there.\n\nYour solution must run in O(log n) time.",examples:[{input:`nums = [-1, 0, 3, 5, 9, 12], target = 9`,output:`4`,explain:`9 is at index 4.`},{input:`nums = [-1, 0, 3, 5, 9, 12], target = 2`,output:`-1`,explain:`2 is not in the array.`}],constraints:[`0 <= nums.length <= 10^4`,`Values are distinct and sorted ascending`],function:{javascript:`binarySearch`,python:`binary_search`},params:[`nums`,`target`],starter:{javascript:`function binarySearch(nums, target) {
  // your code here
}
`,python:`def binary_search(nums, target):
    # your code here
    pass
`},tests:[{args:[[-1,0,3,5,9,12],9],expected:4},{args:[[-1,0,3,5,9,12],2],expected:-1},{args:[[5],5],expected:0},{args:[[5],-5],expected:-1,hidden:!0},{args:[[],3],expected:-1,hidden:!0},{args:[[1,3,5,7,9,11,13],1],expected:0,hidden:!0},{args:[[1,3,5,7,9,11,13],13],expected:6,hidden:!0},{args:[[2,4],3],expected:-1,hidden:!0}],compare:`exact`,hints:[`Keep the invariant: if the target is present, it lies in nums[lo..hi].`,`Loop while lo <= hi. Compare nums[mid] with the target and move lo to mid + 1 or hi to mid - 1.`,`Compute mid as lo + (hi - lo) // 2 (or Math.floor in JavaScript) so it is a whole number.`],solution:{javascript:`function binarySearch(nums, target) {
  let lo = 0
  let hi = nums.length - 1
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2)
    if (nums[mid] === target) return mid
    if (nums[mid] < target) lo = mid + 1
    else hi = mid - 1
  }
  return -1
}
`,python:`def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`},explanation:`The inclusive template keeps the target, if present, inside nums[lo..hi]. Each comparison discards mid and one half, so the range shrinks every step; when it is empty, the target is absent.`,complexity:{time:`O(log n)`,space:`O(1)`}},{id:`search-insert-position`,title:`Search Insert Position`,difficulty:`easy`,pattern:`Lower bound (half-open)`,topic:`swe-binary-search`,tags:[`array`,`binary search`],prompt:"Given a sorted array of distinct integers `nums` and a `target`, return the index of `target` if it is present. Otherwise return the index where it would be inserted to keep the array sorted.\n\nYour solution must run in O(log n) time.",examples:[{input:`nums = [1, 3, 5, 6], target = 5`,output:`2`,explain:`5 is at index 2.`},{input:`nums = [1, 3, 5, 6], target = 7`,output:`4`,explain:`7 goes after the last element.`}],constraints:[`0 <= nums.length <= 10^4`,`Values are distinct and sorted ascending`],function:{javascript:`searchInsert`,python:`search_insert`},params:[`nums`,`target`],starter:{javascript:`function searchInsert(nums, target) {
  // your code here
}
`,python:`def search_insert(nums, target):
    # your code here
    pass
`},tests:[{args:[[1,3,5,6],5],expected:2},{args:[[1,3,5,6],2],expected:1},{args:[[1,3,5,6],7],expected:4},{args:[[1,3,5,6],0],expected:0,hidden:!0},{args:[[],4],expected:0,hidden:!0},{args:[[1],1],expected:0,hidden:!0},{args:[[1,3],3],expected:1,hidden:!0},{args:[[-10,-3,0,8],-4],expected:1,hidden:!0}],compare:`exact`,hints:[`You want the first index whose value is at least the target: the lower bound.`,`Use a half-open range with lo = 0 and hi = len(nums), because the answer can be past the end.`,`While lo < hi: if nums[mid] < target, lo = mid + 1; otherwise hi = mid. Return lo.`],solution:{javascript:`function searchInsert(nums, target) {
  let lo = 0
  let hi = nums.length
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2)
    if (nums[mid] < target) lo = mid + 1
    else hi = mid
  }
  return lo
}
`,python:`def search_insert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo
`},explanation:`This is the lower bound: everything before lo is smaller than the target and everything from hi on is at least the target. When they meet, lo is both the target's index (if present) and its insert position. Starting hi at len(nums) allows the after-the-end answer.`,complexity:{time:`O(log n)`,space:`O(1)`}},{id:`find-min-rotated`,title:`Minimum of a Rotated Sorted Array`,difficulty:`medium`,pattern:`Binary search against an endpoint`,topic:`swe-binary-search`,tags:[`array`,`binary search`],prompt:"An array of distinct integers was sorted in ascending order and then rotated some number of times (possibly zero), so `[0, 1, 2, 4, 5, 6, 7]` might have become `[4, 5, 6, 7, 0, 1, 2]`.\n\nGiven the rotated array `nums`, return its smallest element in O(log n) time.",examples:[{input:`nums = [3, 4, 5, 1, 2]`,output:`1`,explain:`The sorted array [1, 2, 3, 4, 5] was rotated 3 times.`},{input:`nums = [11, 13, 15, 17]`,output:`11`,explain:`Not rotated at all.`}],constraints:[`1 <= nums.length <= 5000`,`All values are distinct`],function:{javascript:`findMin`,python:`find_min`},params:[`nums`],starter:{javascript:`function findMin(nums) {
  // your code here
}
`,python:`def find_min(nums):
    # your code here
    pass
`},tests:[{args:[[3,4,5,1,2]],expected:1},{args:[[4,5,6,7,0,1,2]],expected:0},{args:[[11,13,15,17]],expected:11},{args:[[1]],expected:1,hidden:!0},{args:[[2,1]],expected:1,hidden:!0},{args:[[5,1,2,3,4]],expected:1,hidden:!0},{args:[[2,3,4,5,1]],expected:1,hidden:!0},{args:[[-4,-2,0,-9,-7]],expected:-9,hidden:!0}],compare:`exact`,hints:[`The array is two sorted runs; the minimum is where the second run starts.`,`Compare nums[mid] with nums[hi]. If nums[mid] is bigger, the drop is to the right of mid.`,`Otherwise mid..hi is sorted, so the minimum is at mid or to its left: hi = mid. Loop while lo < hi.`],solution:{javascript:`function findMin(nums) {
  let lo = 0
  let hi = nums.length - 1
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2)
    if (nums[mid] > nums[hi]) lo = mid + 1
    else hi = mid
  }
  return nums[lo]
}
`,python:`def find_min(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]
`},explanation:`If nums[mid] > nums[hi], the rotation point lies in (mid, hi]; otherwise mid..hi is sorted and the minimum is at mid or before it. This is the first-true template, so hi = mid pairs with a mid that rounds down. Comparing with nums[hi] also handles an unrotated array.`,complexity:{time:`O(log n)`,space:`O(1)`}},{id:`search-rotated-sorted`,title:`Search in a Rotated Sorted Array`,difficulty:`medium`,pattern:`Binary search on the sorted half`,topic:`swe-binary-search`,tags:[`array`,`binary search`],prompt:"An array of distinct integers was sorted in ascending order and then rotated at an unknown point, for example `[4, 5, 6, 7, 0, 1, 2]`. Given the rotated array `nums` and a `target`, return the index of `target`, or `-1` if it is not present.\n\nYour solution must run in O(log n) time.",examples:[{input:`nums = [4, 5, 6, 7, 0, 1, 2], target = 0`,output:`4`,explain:`0 is at index 4.`},{input:`nums = [4, 5, 6, 7, 0, 1, 2], target = 3`,output:`-1`,explain:`3 is not present.`}],constraints:[`1 <= nums.length <= 5000`,`All values are distinct`],function:{javascript:`searchRotated`,python:`search_rotated`},params:[`nums`,`target`],starter:{javascript:`function searchRotated(nums, target) {
  // your code here
}
`,python:`def search_rotated(nums, target):
    # your code here
    pass
`},tests:[{args:[[4,5,6,7,0,1,2],0],expected:4},{args:[[4,5,6,7,0,1,2],3],expected:-1},{args:[[1],0],expected:-1},{args:[[1],1],expected:0,hidden:!0},{args:[[3,1],1],expected:1,hidden:!0},{args:[[5,1,3],5],expected:0,hidden:!0},{args:[[6,7,1,2,3,4,5],6],expected:0,hidden:!0},{args:[[6,7,1,2,3,4,5],5],expected:6,hidden:!0},{args:[[1,3],3],expected:1,hidden:!0}],compare:`exact`,hints:[`Around any mid, at least one half (lo..mid or mid..hi) is sorted.`,`If nums[lo] <= nums[mid], the left half is sorted; otherwise the right half is.`,`If the target lies within the sorted half's range, search that half; otherwise search the other one.`],solution:{javascript:`function searchRotated(nums, target) {
  let lo = 0
  let hi = nums.length - 1
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2)
    if (nums[mid] === target) return mid
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1
      else lo = mid + 1
    } else {
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1
      else hi = mid - 1
    }
  }
  return -1
}
`,python:`def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1
`},explanation:`Use the inclusive template. At each mid one half is sorted, found by comparing nums[lo] with nums[mid] (<= so a one-element left half counts as sorted). A sorted half has a known range, so you can tell whether the target is inside it and discard the other half.`,complexity:{time:`O(log n)`,space:`O(1)`}},{id:`min-printing-speed`,title:`Minimum Printing Speed`,difficulty:`medium`,pattern:`Binary search on the answer`,topic:`swe-binary-search`,tags:[`binary search`,`search on answer`],prompt:"A print shop has print jobs, where `jobs[i]` is the number of pages in job `i`, and `hours` hours to finish all of them. The printer runs at an integer speed of `s` pages per hour. Each hour it works on one job only: it prints up to `s` pages of that job, and if the job had fewer than `s` pages left, it finishes the job and stays idle for the rest of that hour.\n\nReturn the minimum speed `s` that finishes every job within `hours` hours. There are always at least as many hours as jobs.",examples:[{input:`jobs = [3, 6, 7, 11], hours = 8`,output:`4`,explain:`At speed 4: 1 + 2 + 2 + 3 = 8 hours. At speed 3 it takes 10.`},{input:`jobs = [30, 11, 23, 4, 20], hours = 5`,output:`30`,explain:`With one hour per job, the speed must cover the largest job.`}],constraints:[`1 <= jobs.length <= 10^4`,`jobs.length <= hours <= 10^9`,`1 <= jobs[i] <= 10^9`],function:{javascript:`minSpeed`,python:`min_speed`},params:[`jobs`,`hours`],starter:{javascript:`function minSpeed(jobs, hours) {
  // your code here
}
`,python:`def min_speed(jobs, hours):
    # your code here
    pass
`},tests:[{args:[[3,6,7,11],8],expected:4},{args:[[30,11,23,4,20],5],expected:30},{args:[[30,11,23,4,20],6],expected:23},{args:[[1],1],expected:1,hidden:!0},{args:[[5,5,5],15],expected:1,hidden:!0},{args:[[1e9],2],expected:5e8,hidden:!0},{args:[[312884470],312884469],expected:2,hidden:!0},{args:[[2,2],2],expected:2,hidden:!0}],compare:`exact`,hints:[`If speed s finishes in time, so does every faster speed. The answers form no, ..., no, yes, ..., yes.`,`Search speeds from 1 to max(jobs). For a speed s, the hours needed are the sum of ceil(pages / s).`,`Find the first feasible speed: if mid works, hi = mid; otherwise lo = mid + 1. Use integer ceiling division.`],solution:{javascript:`function minSpeed(jobs, hours) {
  const hoursAt = (s) => {
    let total = 0
    for (const p of jobs) total += Math.ceil(p / s)
    return total
  }
  let lo = 1
  let hi = Math.max(...jobs)
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2)
    if (hoursAt(mid) <= hours) hi = mid
    else lo = mid + 1
  }
  return lo
}
`,python:`def min_speed(jobs, hours):
    def hours_at(s):
        return sum((p + s - 1) // s for p in jobs)

    lo, hi = 1, max(jobs)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if hours_at(mid) <= hours:
            hi = mid
        else:
            lo = mid + 1
    return lo
`},explanation:`Feasibility is monotonic in the speed, so binary search the speeds 1 to max(jobs) for the first one that fits. Each check sums integer ceilings over the jobs. max(jobs) always works because there is at least one hour per job.`,complexity:{time:`O(n log M), where M is the largest job`,space:`O(1)`}},{id:`search-2d-matrix`,title:`Search a Sorted Grid`,difficulty:`medium`,pattern:`Binary search on a flattened index`,topic:`swe-binary-search`,tags:[`matrix`,`binary search`],prompt:"Each row of the grid `matrix` is sorted in increasing order, and the first value of every row is greater than the last value of the row above it, so reading the rows one after another gives a single sorted list. Return `true` if `target` is in the grid.\n\nAim for O(log(rows * cols)).",examples:[{input:`matrix = [[2, 4, 7, 9], [12, 15, 18, 20], [25, 31, 40, 41]], target = 18`,output:`true`},{input:`same matrix, target = 21`,output:`false`,explain:`21 would sit between 20 and 25, at the boundary between two rows.`}],constraints:[`1 <= rows, cols <= 100`,`-10^4 <= matrix[r][c], target <= 10^4`],function:{javascript:`searchMatrix`,python:`search_matrix`},params:[`matrix`,`target`],starter:{javascript:`function searchMatrix(matrix, target) {
  // your code here
}
`,python:`def search_matrix(matrix, target):
    # your code here
    pass
`},tests:[{args:[[[2,4,7,9],[12,15,18,20],[25,31,40,41]],18],expected:!0},{args:[[[2,4,7,9],[12,15,18,20],[25,31,40,41]],21],expected:!1},{args:[[[5]],5],expected:!0,hidden:!0},{args:[[[5]],4],expected:!1,hidden:!0},{args:[[[2,4,7,9],[12,15,18,20],[25,31,40,41]],1],expected:!1,hidden:!0},{args:[[[2,4,7,9],[12,15,18,20],[25,31,40,41]],50],expected:!1,hidden:!0},{args:[[[2,4,7,9],[12,15,18,20],[25,31,40,41]],2],expected:!0,hidden:!0},{args:[[[2,4,7,9],[12,15,18,20],[25,31,40,41]],41],expected:!0,hidden:!0},{args:[[[1],[3],[5],[7]],7],expected:!0,hidden:!0},{args:[[[-5,-2,0,3]],-2],expected:!0,hidden:!0},{args:[[[-5,-2,0,3]],-1],expected:!1,hidden:!0}],compare:`exact`,hints:[`Treat the grid as one sorted list of length rows * cols without copying it.`,"Position i of that imaginary list is the cell at row `i // cols`, column `i % cols`.","Run an ordinary binary search on `lo = 0`, `hi = rows * cols - 1`, reading values through that formula."],solution:{javascript:`function searchMatrix(matrix, target) {
  const cols = matrix[0].length
  let lo = 0
  let hi = matrix.length * cols - 1
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    const value = matrix[Math.floor(mid / cols)][mid % cols] // flat index -> row, column
    if (value === target) return true
    if (value < target) lo = mid + 1
    else hi = mid - 1
  }
  return false
}
`,python:`def search_matrix(matrix, target):
    cols = len(matrix[0])
    lo, hi = 0, len(matrix) * cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        value = matrix[mid // cols][mid % cols]     # flat index -> row, column
        if value == target:
            return True
        if value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False
`},explanation:`Because each row starts above where the previous one ended, the grid is one sorted list folded into rows. Mapping a flat index i to (i // cols, i % cols) lets a standard inclusive binary search run over it directly, in O(log(rows * cols)) with no copying. Two binary searches (first pick the row, then search inside it) are equally fast and also fine to present.`,complexity:{time:`O(log(rows * cols))`,space:`O(1)`}}],ae={set:s,title:c,challenges:l},oe=e({challenges:()=>f,default:()=>se,set:()=>u,title:()=>d}),u=`bit-manipulation`,d=`Bit manipulation`,f=[{id:`single-number`,title:`Single Number`,difficulty:`easy`,pattern:`XOR cancellation`,topic:`swe-bit-manipulation`,tags:[`array`,`bit manipulation`,`xor`],prompt:`In the list \`nums\`, every value appears exactly twice except one, which appears once. Return that value.

Aim for O(n) time and O(1) extra space.`,examples:[{input:`nums = [4, 1, 2, 1, 2]`,output:`4`},{input:`nums = [2, 2, 1]`,output:`1`}],constraints:[`1 <= nums.length <= 3 * 10^4, and the length is odd`,`-3 * 10^4 <= nums[i] <= 3 * 10^4`,`Every value appears twice except exactly one`],function:{javascript:`singleNumber`,python:`single_number`},params:[`nums`],starter:{javascript:`function singleNumber(nums) {
  // your code here
}
`,python:`def single_number(nums):
    # your code here
    pass
`},tests:[{args:[[4,1,2,1,2]],expected:4},{args:[[2,2,1]],expected:1},{args:[[1]],expected:1},{args:[[-1,-1,-2]],expected:-2,hidden:!0},{args:[[0,7,7]],expected:0,hidden:!0},{args:[[10,-3,10,99,99]],expected:-3,hidden:!0},{args:[[22113,-13260,-28100,18613,15249,-28100,18489,10822,25073,4736,12731,12731,25149,25149,18613,22113,10822,-6504,15249,-13260,4736,18489,-6504]],expected:25073,hidden:!0}],compare:`exact`,hints:[`A set or a counter solves it in O(n) space. Can you cancel the pairs instead of remembering them?`,`XOR has a ^ a = 0 and a ^ 0 = a, and the order of operations does not matter.`,`XOR every number together, starting from 0. The pairs cancel and the single value is what remains.`],solution:{javascript:`function singleNumber(nums) {
  let x = 0
  for (const n of nums) x ^= n
  return x
}
`,python:`def single_number(nums):
    x = 0
    for n in nums:
        x ^= n          # pairs cancel: a ^ a = 0
    return x
`},explanation:`XOR is commutative and associative, a ^ a = 0 and a ^ 0 = a. XOR-ing the whole list therefore cancels every pair, wherever its two copies sit, and leaves the value that appears once. It works for negative numbers in both languages, because the values fit in 32 bits.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`number-of-1-bits`,title:`Number of 1 Bits`,difficulty:`easy`,pattern:`Clear the lowest set bit`,topic:`swe-bit-manipulation`,tags:[`bit manipulation`],prompt:"Given a non-negative integer `n`, return how many 1 bits its binary representation has (its population count).",examples:[{input:`n = 11`,output:`3`,explain:`11 is 1011 in binary.`},{input:`n = 128`,output:`1`,explain:`128 is 10000000.`}],constraints:[`0 <= n <= 2^31 - 1`],function:{javascript:`hammingWeight`,python:`hamming_weight`},params:[`n`],starter:{javascript:`function hammingWeight(n) {
  // your code here
}
`,python:`def hamming_weight(n):
    # your code here
    pass
`},tests:[{args:[11],expected:3},{args:[128],expected:1},{args:[0],expected:0},{args:[2147483645],expected:30,hidden:!0},{args:[2147483647],expected:31,hidden:!0},{args:[1],expected:1,hidden:!0},{args:[1073741824],expected:1,hidden:!0},{args:[43261596],expected:12,hidden:!0}],compare:`exact`,hints:[`You could test each of the 31 bits with (n >> k) & 1 and add them up.`,`Faster: n & (n - 1) clears the lowest set bit. How many times can you do that before n becomes 0?`,`Loop while n is not 0: n &= n - 1 and count one per pass.`],solution:{javascript:`function hammingWeight(n) {
  let count = 0
  while (n !== 0) {
    n &= n - 1     // clear the lowest set bit
    count++
  }
  return count
}
`,python:`def hamming_weight(n):
    count = 0
    while n:
        n &= n - 1      # clear the lowest set bit
        count += 1
    return count
`},explanation:`Brian Kernighan's trick: n & (n - 1) removes exactly one set bit (the lowest), so the loop runs once per 1 bit instead of once per bit position. In Python, bin(n).count("1") or n.bit_count() (3.10+) also work. In JavaScript the operators work on 32-bit signed integers, which is fine here because n stays below 2^31.`,complexity:{time:`O(number of set bits), at most 31 iterations`,space:`O(1)`}},{id:`counting-bits`,title:`Counting Bits`,difficulty:`easy`,pattern:`Bits plus dynamic programming`,topic:`swe-bit-manipulation`,tags:[`bit manipulation`,`dynamic programming`],prompt:"Given a non-negative integer `n`, return a list `ans` of length `n + 1` where `ans[i]` is the number of 1 bits in `i`, for every `i` from 0 to `n`.\n\nCan you do it in one pass, in O(n) time overall?",examples:[{input:`n = 2`,output:`[0, 1, 1]`,explain:`0 is 0, 1 is 1, 2 is 10.`},{input:`n = 5`,output:`[0, 1, 1, 2, 1, 2]`}],constraints:[`0 <= n <= 10^5`],function:{javascript:`countBits`,python:`count_bits`},params:[`n`],starter:{javascript:`function countBits(n) {
  // your code here
}
`,python:`def count_bits(n):
    # your code here
    pass
`},tests:[{args:[2],expected:[0,1,1]},{args:[5],expected:[0,1,1,2,1,2]},{args:[0],expected:[0]},{args:[1],expected:[0,1],hidden:!0},{args:[8],expected:[0,1,1,2,1,2,2,3,1],hidden:!0},{args:[16],expected:[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4,1],hidden:!0},{args:[31],expected:[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4,1,2,2,3,2,3,3,4,2,3,3,4,3,4,4,5],hidden:!0}],compare:`exact`,hints:[`Counting each number's bits separately takes O(n log n). Can an answer you already have help?`,`i >> 1 is i with its last bit dropped, a smaller number whose count is already in the list.`,`ans[i] = ans[i >> 1] + (i & 1). Another option: ans[i] = ans[i & (i - 1)] + 1.`],solution:{javascript:`function countBits(n) {
  const ans = new Array(n + 1).fill(0)
  for (let i = 1; i <= n; i++) {
    ans[i] = ans[i >> 1] + (i & 1)
  }
  return ans
}
`,python:`def count_bits(n):
    ans = [0] * (n + 1)
    for i in range(1, n + 1):
        ans[i] = ans[i >> 1] + (i & 1)   # i without its last bit, plus that bit
    return ans
`},explanation:`A tiny DP over the numbers themselves. Dropping the last bit (i >> 1) gives a smaller number whose count is already known, and i & 1 says whether the dropped bit was a 1. Each entry costs O(1), so the whole list takes O(n).`,complexity:{time:`O(n)`,space:`O(n) for the output`}},{id:`power-of-two`,title:`Power of Two`,difficulty:`easy`,pattern:`Single set bit test`,topic:`swe-bit-manipulation`,tags:[`bit manipulation`,`math`],prompt:"Given an integer `n`, return `true` if it is a power of two (1, 2, 4, 8, ...), otherwise `false` (`True` or `False` in Python). Zero and negative numbers are never powers of two.\n\nCan you do it without a loop?",examples:[{input:`n = 16`,output:`true`,explain:`16 = 2^4, binary 10000.`},{input:`n = 6`,output:`false`,explain:`6 is 110 in binary: two bits are set.`}],constraints:[`-2^31 <= n <= 2^31 - 1`],function:{javascript:`isPowerOfTwo`,python:`is_power_of_two`},params:[`n`],starter:{javascript:`function isPowerOfTwo(n) {
  // your code here
}
`,python:`def is_power_of_two(n):
    # your code here
    pass
`},tests:[{args:[16],expected:!0},{args:[6],expected:!1},{args:[1],expected:!0},{args:[0],expected:!1,hidden:!0},{args:[-16],expected:!1,hidden:!0},{args:[1073741824],expected:!0,hidden:!0},{args:[-2147483648],expected:!1,hidden:!0},{args:[2147483647],expected:!1,hidden:!0},{args:[3],expected:!1,hidden:!0},{args:[536870912],expected:!0,hidden:!0}],compare:`exact`,hints:[`Write a few powers of two in binary. How many bits are set in each?`,`n & (n - 1) clears the lowest set bit, so it is 0 exactly when n has at most one set bit.`,`Remember the guard: 0 and negative numbers must return false. In JavaScript, parenthesize: (n & (n - 1)) === 0.`],solution:{javascript:`function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0
}
`,python:`def is_power_of_two(n):
    return n > 0 and n & (n - 1) == 0
`},explanation:`A positive power of two has exactly one set bit, and n & (n - 1) clears the lowest set bit, so the result is 0 only when that was the only bit. The n > 0 guard rejects 0 (where 0 & -1 is 0) and negative numbers such as -2^31, whose 32-bit pattern also has a single set bit. In JavaScript the parentheses matter, because === binds more tightly than &.`,complexity:{time:`O(1)`,space:`O(1)`}}],se={set:u,title:d,challenges:f},ce=e({challenges:()=>h,default:()=>le,set:()=>p,title:()=>m}),p=`dynamic-programming`,m=`Dynamic programming`,h=[{id:`climbing-stairs`,title:`Climbing Stairs`,difficulty:`easy`,pattern:`1D dynamic programming`,topic:`swe-dynamic-programming`,tags:[`dynamic programming`,`recursion`,`memoization`],prompt:"A staircase has `n` steps. Each move climbs either 1 step or 2 steps. Return the number of different sequences of moves that end exactly on step `n`.",examples:[{input:`n = 3`,output:`3`,explain:`1 + 1 + 1, 1 + 2 and 2 + 1.`},{input:`n = 5`,output:`8`}],constraints:[`1 <= n <= 45`],function:{javascript:`climbStairs`,python:`climb_stairs`},params:[`n`],starter:{javascript:`function climbStairs(n) {
  // your code here
}
`,python:`def climb_stairs(n):
    # your code here
    pass
`},tests:[{args:[3],expected:3},{args:[5],expected:8},{args:[1],expected:1},{args:[2],expected:2,hidden:!0},{args:[10],expected:89,hidden:!0},{args:[30],expected:1346269,hidden:!0},{args:[45],expected:1836311903,hidden:!0}],compare:`exact`,hints:[`Think about the last move: you reach step n from step n - 1 or from step n - 2.`,`So ways(n) = ways(n - 1) + ways(n - 2), with ways(1) = 1 and ways(2) = 2. Plain recursion is far too slow for n = 45.`,`Fill the values from the bottom up, keeping only the last two in variables.`],solution:{javascript:`function climbStairs(n) {
  let a = 1
  let b = 2
  for (let i = 1; i < n; i++) {
    const next = a + b
    a = b
    b = next
  }
  return a
}
`,python:`def climb_stairs(n):
    a, b = 1, 2          # ways(1), ways(2)
    for _ in range(n - 1):
        a, b = b, a + b
    return a
`},explanation:`Every way to reach step n ends with a 1-step from n - 1 or a 2-step from n - 2, so ways(n) = ways(n - 1) + ways(n - 2): the Fibonacci recurrence. Computing it bottom-up while keeping only the previous two values gives linear time and constant space.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`house-robber`,title:`House Robber`,difficulty:`medium`,pattern:`1D dynamic programming`,topic:`swe-dynamic-programming`,tags:[`array`,`dynamic programming`],prompt:"Houses stand in a row, and `nums[i]` is the amount of money in house `i`. You may take the money from any set of houses as long as no two of them are next to each other. Return the largest total you can take.\n\nAn empty street gives 0.",examples:[{input:`nums = [1, 2, 3, 1]`,output:`4`,explain:`Take houses 0 and 2: 1 + 3 = 4.`},{input:`nums = [2, 7, 9, 3, 1]`,output:`12`,explain:`Take houses 0, 2 and 4: 2 + 9 + 1 = 12.`}],constraints:[`0 <= nums.length <= 100`,`0 <= nums[i] <= 400`],function:{javascript:`rob`,python:`rob`},params:[`nums`],starter:{javascript:`function rob(nums) {
  // your code here
}
`,python:`def rob(nums):
    # your code here
    pass
`},tests:[{args:[[1,2,3,1]],expected:4},{args:[[2,7,9,3,1]],expected:12},{args:[[5]],expected:5},{args:[[]],expected:0,hidden:!0},{args:[[2,1,1,2]],expected:4,hidden:!0},{args:[[5,1,1,5]],expected:10,hidden:!0},{args:[[0,0,0]],expected:0,hidden:!0},{args:[[165,77,202,333,24,37,274,48,187,298,29,259,109,19]],expected:1348,hidden:!0}],compare:`exact`,hints:[`At house i you either take it or skip it. What do you need to know about the houses before it in each case?`,`best(i) = max(best(i - 1), best(i - 2) + nums[i]): skip house i, or take it on top of the best up to i - 2.`,`Only the last two best values are ever read, so two variables are enough.`],solution:{javascript:`function rob(nums) {
  let prev2 = 0
  let prev1 = 0
  for (const x of nums) {
    const take = prev2 + x
    prev2 = prev1
    prev1 = Math.max(prev1, take)
  }
  return prev1
}
`,python:`def rob(nums):
    prev2, prev1 = 0, 0      # best up to i - 2, best up to i - 1
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1
`},explanation:`Let best(i) be the most you can take from houses 0 to i. Either house i is skipped (best(i - 1)) or taken, which forbids house i - 1 (best(i - 2) + nums[i]). Each step reads only the two previous values, so two rolling variables replace the table. The JavaScript version saves prev2 + x before shifting, so the update order is safe.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`coin-change`,title:`Coin Change`,difficulty:`medium`,pattern:`1D dynamic programming over amounts`,topic:`swe-dynamic-programming`,tags:[`array`,`dynamic programming`],prompt:"You have an unlimited supply of coins of each value in `coins`. Return the **fewest** coins that add up to exactly `amount`. If no combination of coins makes the amount, return `-1`.\n\nAn amount of 0 needs 0 coins.",examples:[{input:`coins = [1, 2, 5], amount = 11`,output:`3`,explain:`5 + 5 + 1.`},{input:`coins = [2], amount = 3`,output:`-1`,explain:`Only even amounts can be made.`},{input:`coins = [1, 3, 4], amount = 6`,output:`2`,explain:`3 + 3. Always taking the biggest coin gives 4 + 1 + 1, which is worse.`}],constraints:[`1 <= coins.length <= 12`,`1 <= coins[i] <= 10^4, all distinct`,`0 <= amount <= 10^4`],function:{javascript:`coinChange`,python:`coin_change`},params:[`coins`,`amount`],starter:{javascript:`function coinChange(coins, amount) {
  // your code here
}
`,python:`def coin_change(coins, amount):
    # your code here
    pass
`},tests:[{args:[[1,2,5],11],expected:3},{args:[[2],3],expected:-1},{args:[[1,3,4],6],expected:2},{args:[[1],0],expected:0,hidden:!0},{args:[[2,5,10,1],27],expected:4,hidden:!0},{args:[[186,419,83,408],6249],expected:20,hidden:!0},{args:[[3,7],5],expected:-1,hidden:!0},{args:[[7,3],23],expected:5,hidden:!0},{args:[[5],1e4],expected:2e3,hidden:!0}],compare:`exact`,hints:[`Greedy (always the biggest coin) fails for coins [1, 3, 4] and amount 6. Think about which coin goes in last instead.`,`Let dp[a] be the fewest coins for amount a. Then dp[a] = 1 + min(dp[a - c]) over every coin c <= a, with dp[0] = 0.`,`Start every dp[a] above 0 at infinity, fill a from 1 to amount, and return -1 if dp[amount] is still infinity.`],solution:{javascript:`function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity)
  dp[0] = 0
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount]
}
`,python:`def coin_change(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount      # dp[a] = fewest coins for amount a
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1
    return dp[amount] if dp[amount] != INF else -1
`},explanation:`Bottom-up DP over amounts. Any way to make amount a ends with some coin c, and the coins before it should make a - c as cheaply as possible, so dp[a] = 1 + min over coins of dp[a - c]. Unreachable amounts stay at infinity, which also keeps them from being chosen by min. Greedy fails here because a big coin can leave a remainder that needs many small coins.`,complexity:{time:`O(amount * coins.length)`,space:`O(amount)`}},{id:`longest-increasing-subsequence`,title:`Longest Increasing Subsequence`,difficulty:`medium`,pattern:`1D dynamic programming, look back at every earlier cell`,topic:`swe-dynamic-programming`,tags:[`array`,`dynamic programming`,`binary search`],prompt:`Given a list of integers \`nums\`, return the length of the longest **strictly increasing subsequence**. A subsequence keeps the original order of the items it uses but may skip items.

An empty list has length 0.`,examples:[{input:`nums = [10, 9, 2, 5, 3, 7, 101, 18]`,output:`4`,explain:`For example [2, 3, 7, 18] or [2, 5, 7, 101].`},{input:`nums = [7, 7, 7, 7]`,output:`1`,explain:`Equal values do not count as increasing.`}],constraints:[`0 <= nums.length <= 2500`,`-10^4 <= nums[i] <= 10^4`],function:{javascript:`lengthOfLIS`,python:`length_of_lis`},params:[`nums`],starter:{javascript:`function lengthOfLIS(nums) {
  // your code here
}
`,python:`def length_of_lis(nums):
    # your code here
    pass
`},tests:[{args:[[10,9,2,5,3,7,101,18]],expected:4},{args:[[7,7,7,7]],expected:1},{args:[[0,1,0,3,2,3]],expected:4},{args:[[]],expected:0,hidden:!0},{args:[[1,2,3,0]],expected:3,hidden:!0},{args:[[5,4,3,2,1]],expected:1,hidden:!0},{args:[[4,10,4,3,8,9]],expected:3,hidden:!0},{args:[[-2,-1]],expected:2,hidden:!0},{args:[[-15,7,6,-16,-5,-15,15,7,-17,16,-13,-6,20,20,17]],expected:5,hidden:!0}],compare:`exact`,hints:[`To know whether nums[i] can extend a subsequence, you need that subsequence's last value. Define the state so the last value is fixed.`,`Let dp[i] be the length of the longest increasing subsequence ending exactly at i: 1 + max(dp[j]) over j < i with nums[j] < nums[i], or 1.`,`The answer is the maximum over all dp[i], not dp at the last index. For O(n log n), keep the smallest tail for each length and use binary search.`],solution:{javascript:`function lengthOfLIS(nums) {
  if (nums.length === 0) return 0
  const dp = new Array(nums.length).fill(1)
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1)
    }
  }
  return Math.max(...dp)
}
`,python:`from bisect import bisect_left

def length_of_lis(nums):
    tails = []          # tails[k] = smallest tail of an increasing run of length k + 1
    for x in nums:
        k = bisect_left(tails, x)
        if k == len(tails):
            tails.append(x)
        else:
            tails[k] = x
    return len(tails)
`},explanation:`The JavaScript solution is the classic O(n^2) DP: dp[i] is the longest increasing subsequence ending at index i, built from the best earlier dp[j] with a smaller value, and the answer is the maximum cell. The Python solution shows the O(n log n) refinement: tails[k] holds the smallest possible last value of an increasing subsequence of length k + 1, which stays sorted, so each number is placed with a binary search. bisect_left (not bisect_right) keeps the subsequence strictly increasing.`,complexity:{time:`O(n^2) for the DP, O(n log n) with tails and binary search`,space:`O(n)`}},{id:`unique-paths`,title:`Unique Paths`,difficulty:`medium`,pattern:`2D grid dynamic programming`,topic:`swe-dynamic-programming`,tags:[`dynamic programming`,`matrix`,`combinatorics`],prompt:"A robot starts in the top-left cell of a grid with `m` rows and `n` columns. On each move it goes one cell right or one cell down. Return the number of different paths that end in the bottom-right cell.",examples:[{input:`m = 3, n = 7`,output:`28`},{input:`m = 3, n = 2`,output:`3`,explain:`Down-down-right, down-right-down and right-down-down.`}],constraints:[`1 <= m, n <= 50`,`The answer is at most 2 * 10^9`],function:{javascript:`uniquePaths`,python:`unique_paths`},params:[`m`,`n`],starter:{javascript:`function uniquePaths(m, n) {
  // your code here
}
`,python:`def unique_paths(m, n):
    # your code here
    pass
`},tests:[{args:[3,7],expected:28},{args:[3,2],expected:3},{args:[1,1],expected:1},{args:[7,3],expected:28,hidden:!0},{args:[10,10],expected:48620,hidden:!0},{args:[1,9],expected:1,hidden:!0},{args:[23,12],expected:193536720,hidden:!0},{args:[5,1],expected:1,hidden:!0}],compare:`exact`,hints:[`The last move into a cell comes either from the cell above or from the cell to its left.`,`paths[r][c] = paths[r - 1][c] + paths[r][c - 1], and every cell in the first row or first column has exactly 1 path.`,`You only need one row: update it left to right with row[c] += row[c - 1].`],solution:{javascript:`function uniquePaths(m, n) {
  const row = new Array(n).fill(1)
  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      row[c] += row[c - 1]
    }
  }
  return row[n - 1]
}
`,python:`def unique_paths(m, n):
    row = [1] * n                 # first row: one path to each cell
    for _ in range(1, m):
        for c in range(1, n):
            row[c] += row[c - 1]  # from above (old value) + from the left
    return row[-1]
`},explanation:`Grid DP: the number of paths into a cell is the number into the cell above plus the number into the cell to the left, with 1 along the top row and left column. Because a row only reads the row above, one array updated in place is enough. The closed form C(m + n - 2, m - 1) gives the same answer and is a good check.`,complexity:{time:`O(m * n)`,space:`O(n)`}},{id:`longest-common-subsequence`,title:`Longest Common Subsequence`,difficulty:`medium`,pattern:`2D dynamic programming over two sequences`,topic:`swe-dynamic-programming`,tags:[`string`,`dynamic programming`],prompt:"Given two strings `text1` and `text2`, return the length of their longest **common subsequence**: the longest string that can be formed from both by deleting zero or more characters without reordering the rest. Return 0 if they share no characters.",examples:[{input:`text1 = "abcde", text2 = "ace"`,output:`3`,explain:`"ace" is a subsequence of both.`},{input:`text1 = "abc", text2 = "def"`,output:`0`}],constraints:[`0 <= text1.length, text2.length <= 1000`,`Both strings contain only English letters`],function:{javascript:`longestCommonSubsequence`,python:`longest_common_subsequence`},params:[`text1`,`text2`],starter:{javascript:`function longestCommonSubsequence(text1, text2) {
  // your code here
}
`,python:`def longest_common_subsequence(text1, text2):
    # your code here
    pass
`},tests:[{args:[`abcde`,`ace`],expected:3},{args:[`abc`,`def`],expected:0},{args:[`abc`,`abc`],expected:3},{args:[``,`abc`],expected:0,hidden:!0},{args:[`ABCBDAB`,`BDCABA`],expected:4,hidden:!0},{args:[`bsbininm`,`jmjkbkjkv`],expected:1,hidden:!0},{args:[`oxcpqrsvwf`,`shmtulqrypy`],expected:2,hidden:!0},{args:[`aaaa`,`aa`],expected:2,hidden:!0}],compare:`exact`,hints:[`Use a table over prefixes: dp[i][j] is the answer for the first i characters of text1 and the first j characters of text2.`,`If text1[i - 1] == text2[j - 1], dp[i][j] = dp[i - 1][j - 1] + 1. Otherwise dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]).`,`Add an extra row and column of zeros for the empty prefixes so you never index out of range. The answer is the bottom-right cell.`],solution:{javascript:`function longestCommonSubsequence(text1, text2) {
  const m = text1.length
  const n = text2.length
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1
      else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
    }
  }
  return dp[m][n]
}
`,python:`def longest_common_subsequence(text1, text2):
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]
`},explanation:`Two-sequence DP over prefixes. When the last characters match, both can end the common subsequence, so extend the diagonal answer by 1. When they differ, one of them is unused, so take the better of dropping either. The extra zero row and column are the empty-prefix base cases. Keeping only two rows reduces space to O(min(m, n)) if only the length is needed.`,complexity:{time:`O(m * n)`,space:`O(m * n), or O(min(m, n)) with two rows`}},{id:`word-break`,title:`Word Break`,difficulty:`medium`,pattern:`1D dynamic programming over prefixes`,topic:`swe-dynamic-programming`,tags:[`dynamic programming`,`string`,`hash set`],prompt:"Given a string `s` and a list of dictionary `words`, return `true` if `s` can be split into a sequence of one or more dictionary words with nothing left over. A dictionary word can be used any number of times.",examples:[{input:`s = "sunflowerseed", words = ["sun", "flower", "seed", "flow", "sunflower"]`,output:`true`,explain:`"sunflower" + "seed", or "sun" + "flower" + "seed".`},{input:`s = "dogsandcat", words = ["dog", "dogs", "sand", "and", "cats"]`,output:`false`,explain:`"dogs" + "and" and "dog" + "sand" both leave "cat", which is not in the list.`}],constraints:[`1 <= s.length <= 300`,`1 <= words.length <= 1000`,`1 <= words[i].length <= 20`,`All strings are lowercase English letters`],function:{javascript:`wordBreak`,python:`word_break`},params:[`s`,`words`],starter:{javascript:`function wordBreak(s, words) {
  // your code here
}
`,python:`def word_break(s, words):
    # your code here
    pass
`},tests:[{args:[`sunflowerseed`,[`sun`,`flower`,`seed`,`flow`,`sunflower`]],expected:!0},{args:[`dogsandcat`,[`dog`,`dogs`,`sand`,`and`,`cats`]],expected:!1},{args:[`a`,[`b`]],expected:!1,hidden:!0},{args:[`aaaa`,[`a`]],expected:!0,hidden:!0},{args:[`ab`,[`a`,`b`,`ab`]],expected:!0,hidden:!0},{args:[`notebookend`,[`note`,`book`,`notebook`,`end`,`bookend`]],expected:!0,hidden:!0},{args:[`cars`,[`car`,`ca`,`rs`]],expected:!0,hidden:!0},{args:[`aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaab`,[`a`,`aa`,`aaa`,`aaaa`,`aaaaa`]],expected:!1,hidden:!0},{args:[`catcatdog`,[`cat`,`dog`]],expected:!0,hidden:!0}],compare:`exact`,hints:[`Trying every split recursively repeats the same suffixes over and over, which is exponential on inputs like "aaaa...ab".`,'Let `ok[i]` mean "the first i characters can be split". `ok[0]` is true: the empty prefix needs no words.',"`ok[i]` is true if some `j < i` has `ok[j]` true and `s[j:i]` in the dictionary (use a set). The answer is `ok[len(s)]`."],solution:{javascript:`function wordBreak(s, words) {
  const dict = new Set(words)
  const ok = new Array(s.length + 1).fill(false) // ok[i]: the first i characters can be split
  ok[0] = true
  for (let i = 1; i <= s.length; i++) {
    for (let j = 0; j < i; j++) {
      if (ok[j] && dict.has(s.slice(j, i))) {
        ok[i] = true
        break
      }
    }
  }
  return ok[s.length]
}
`,python:`def word_break(s, words):
    dictionary = set(words)
    ok = [False] * (len(s) + 1)         # ok[i]: the first i characters can be split
    ok[0] = True
    for i in range(1, len(s) + 1):
        for j in range(i):
            if ok[j] and s[j:i] in dictionary:
                ok[i] = True
                break
    return ok[len(s)]
`},explanation:`Whether a prefix can be split depends only on whether some shorter prefix can be split and the piece between them is a word. Computing ok left to right answers each prefix once, so the exponential recursion collapses to O(n^2) substring checks. Limiting j to at most the longest word length behind i is a useful speedup. A recursive version with memoization on the start index is the same algorithm top-down.`,complexity:{time:`O(n^2 * L) for word length L (substring hashing)`,space:`O(n + total dictionary size)`}},{id:`decode-ways`,title:`Decode Ways`,difficulty:`medium`,pattern:`1D dynamic programming with one- and two-digit steps`,topic:`swe-dynamic-programming`,tags:[`dynamic programming`,`string`],prompt:'A message of capital letters was encoded by replacing each letter with its position in the alphabet: `A` became `"1"`, `B` became `"2"`, and so on up to `Z`, which became `"26"`. Given the digit string `s`, return how many different messages it could have come from.\n\nA group of digits can never start with `0`, so `"06"` is not a code for `F`. If `s` cannot be decoded at all, return `0`.',examples:[{input:`s = "1123"`,output:`5`,explain:`1 1 2 3, 11 2 3, 1 12 3, 1 1 23 and 11 23.`},{input:`s = "2101"`,output:`1`,explain:`Only 2 10 1 works: "21 0 1" would need a group that is just 0.`}],constraints:[`1 <= s.length <= 100`,`s contains only digits`],function:{javascript:`numDecodings`,python:`num_decodings`},params:[`s`],starter:{javascript:`function numDecodings(s) {
  // your code here
}
`,python:`def num_decodings(s):
    # your code here
    pass
`},tests:[{args:[`1123`],expected:5},{args:[`2101`],expected:1},{args:[`226`],expected:3},{args:[`0`],expected:0,hidden:!0},{args:[`10`],expected:1,hidden:!0},{args:[`100`],expected:0,hidden:!0},{args:[`27`],expected:1,hidden:!0},{args:[`301`],expected:0,hidden:!0},{args:[`11106`],expected:2,hidden:!0},{args:[`111111111111111111111111111111`],expected:1346269,hidden:!0},{args:[`1201234`],expected:3,hidden:!0}],compare:`exact`,hints:[`Look at the last step of a decoding: it used either the last single digit or the last two digits.`,'Let `ways[i]` count the decodings of the first i characters, with `ways[0] = 1`. Add `ways[i - 1]` if `s[i - 1]` is not "0", and add `ways[i - 2]` if `s[i - 2:i]` is between "10" and "26".',`Each value depends only on the previous two, so two variables are enough.`],solution:{javascript:`function numDecodings(s) {
  let prev2 = 1 // ways to decode the first i - 2 characters
  let prev1 = s[0] === '0' ? 0 : 1 // ways to decode the first i - 1 characters
  for (let i = 2; i <= s.length; i++) {
    let current = 0
    if (s[i - 1] !== '0') current += prev1 // last group is one digit
    const two = Number(s.slice(i - 2, i))
    if (two >= 10 && two <= 26) current += prev2 // last group is two digits
    prev2 = prev1
    prev1 = current
  }
  return prev1
}
`,python:`def num_decodings(s):
    prev2 = 1                           # ways to decode the first i - 2 characters
    prev1 = 0 if s[0] == "0" else 1     # ways to decode the first i - 1 characters
    for i in range(2, len(s) + 1):
        current = 0
        if s[i - 1] != "0":
            current += prev1            # last group is one digit
        if 10 <= int(s[i - 2:i]) <= 26:
            current += prev2            # last group is two digits
        prev2, prev1 = prev1, current
    return prev1
`},explanation:`Every decoding ends with a one-digit group or a two-digit group, so the count for a prefix is the sum of the counts for the two shorter prefixes, each included only when its last group is valid. That is the climbing stairs recurrence with conditions attached. Zeros are the trap: a 0 cannot stand alone, and "10" through "26" are the only valid pairs, so "30" or "06" contribute nothing. Two rolling variables bring space down to O(1).`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`edit-distance`,title:`Edit Distance`,difficulty:`medium`,pattern:`2D dynamic programming over two strings`,topic:`swe-dynamic-programming`,tags:[`dynamic programming`,`string`],prompt:"Given two strings `a` and `b`, return the smallest number of single-character edits that turn `a` into `b`. One edit inserts a character, deletes a character, or replaces one character with another.",examples:[{input:`a = "kitten", b = "sitting"`,output:`3`,explain:`Replace k with s, replace e with i, then insert g at the end.`},{input:`a = "sunday", b = "saturday"`,output:`3`,explain:`Insert a and t after the s, then replace n with r.`}],constraints:[`0 <= a.length, b.length <= 500`,`Lowercase English letters`],function:{javascript:`editDistance`,python:`edit_distance`},params:[`a`,`b`],starter:{javascript:`function editDistance(a, b) {
  // your code here
}
`,python:`def edit_distance(a, b):
    # your code here
    pass
`},tests:[{args:[`kitten`,`sitting`],expected:3},{args:[`sunday`,`saturday`],expected:3},{args:[``,`abc`],expected:3,hidden:!0},{args:[`abc`,``],expected:3,hidden:!0},{args:[``,``],expected:0,hidden:!0},{args:[`same`,`same`],expected:0,hidden:!0},{args:[`abc`,`yabd`],expected:2,hidden:!0},{args:[`algorithm`,`altruistic`],expected:6,hidden:!0},{args:[`flaw`,`lawn`],expected:2,hidden:!0}],compare:`exact`,hints:["Let `dist[i][j]` be the edit distance between the first i characters of a and the first j characters of b. Turning a prefix into an empty string takes one delete per character, so `dist[i][0] = i` and `dist[0][j] = j`.","If `a[i - 1] == b[j - 1]`, the last characters already match: `dist[i][j] = dist[i - 1][j - 1]`.","Otherwise take 1 plus the best of three moves: delete from a (`dist[i - 1][j]`), insert into a (`dist[i][j - 1]`) or replace (`dist[i - 1][j - 1]`)."],solution:{javascript:`function editDistance(a, b) {
  const m = a.length
  const n = b.length
  // dist[i][j] = edits to turn the first i chars of a into the first j chars of b
  const dist = Array.from({ length: m + 1 }, (_, i) => {
    const row = new Array(n + 1).fill(0)
    row[0] = i
    return row
  })
  for (let j = 0; j <= n; j++) dist[0][j] = j
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) dist[i][j] = dist[i - 1][j - 1]
      else dist[i][j] = 1 + Math.min(dist[i - 1][j], dist[i][j - 1], dist[i - 1][j - 1]) // delete, insert, replace
    }
  }
  return dist[m][n]
}
`,python:`def edit_distance(a, b):
    m, n = len(a), len(b)
    # dist[i][j] = edits to turn the first i chars of a into the first j chars of b
    dist = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dist[i][0] = i
    for j in range(n + 1):
        dist[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dist[i][j] = dist[i - 1][j - 1]
            else:
                dist[i][j] = 1 + min(dist[i - 1][j],      # delete a[i - 1]
                                     dist[i][j - 1],      # insert b[j - 1]
                                     dist[i - 1][j - 1])  # replace
    return dist[m][n]
`},explanation:`Look at the last characters of the two prefixes. If they match, no edit is needed for them. If not, the final edit was a delete, an insert or a replace, and each leaves a smaller prefix pair that the table has already solved. Filling the table row by row answers all (m + 1) x (n + 1) pairs once. Each row only reads the row above, so two rows are enough if memory matters.`,complexity:{time:`O(m * n)`,space:`O(m * n), or O(n) with two rows`}}],le={set:p,title:m,challenges:h},ue=e({challenges:()=>v,default:()=>de,set:()=>g,title:()=>_}),g=`graphs`,_=`Graphs`,v=[{id:`number-of-islands`,title:`Number of Islands`,difficulty:`medium`,pattern:`Grid DFS or BFS`,topic:`swe-graphs`,tags:[`graph`,`grid`,`dfs`,`bfs`],prompt:"You are given a map as a grid of `1`s (land) and `0`s (water). An island is a group of land cells connected horizontally or vertically; cells that only touch diagonally are not connected. Everything outside the grid is water.\n\nReturn the number of islands.",examples:[{input:`grid = [[1, 1, 0, 0, 0], [1, 1, 0, 0, 0], [0, 0, 1, 0, 0], [0, 0, 0, 1, 1]]`,output:`3`},{input:`grid = [[1, 0], [0, 1]]`,output:`2`,explain:`Diagonal neighbors are separate islands.`}],constraints:[`1 <= rows, cols <= 20`,`grid[r][c] is 0 or 1`],function:{javascript:`numIslands`,python:`num_islands`},params:[`grid`],starter:{javascript:`function numIslands(grid) {
  // grid is an array of rows of 0s and 1s
}
`,python:`def num_islands(grid):
    # grid is a list of rows of 0s and 1s
    pass
`},tests:[{args:[[[1,1,0,0,0],[1,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1]]],expected:3},{args:[[[1,1,1,1,0],[1,1,0,1,0],[1,1,0,0,0],[0,0,0,0,0]]],expected:1},{args:[[[0]]],expected:0},{args:[[[1]]],expected:1,hidden:!0},{args:[[[1,0,1,0,1]]],expected:3,hidden:!0},{args:[[[0,0],[0,0]]],expected:0,hidden:!0},{args:[[[1,1,1],[0,0,1],[1,1,1],[1,0,0],[1,1,1]]],expected:1,hidden:!0},{args:[[[1,0],[0,1]]],expected:2,hidden:!0},{args:[[[1,0,1],[0,1,0],[1,0,1]]],expected:5,hidden:!0}],compare:`exact`,hints:[`Treat each land cell as a vertex connected to its land neighbors up, down, left and right. What are you really counting?`,`Scan every cell. When you find land you have not visited, that is a new island: count it.`,`Then visit the whole island with DFS or BFS (or sink it by setting cells to 0) so none of its cells is counted again.`],solution:{javascript:`function numIslands(grid) {
  const rows = grid.length
  const cols = grid[0].length
  const seen = grid.map((row) => row.map(() => false))
  let count = 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== 1 || seen[r][c]) continue
      count++
      const stack = [[r, c]]
      seen[r][c] = true
      while (stack.length) {
        const [cr, cc] = stack.pop()
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nr = cr + dr
          const nc = cc + dc
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue
          if (grid[nr][nc] !== 1 || seen[nr][nc]) continue
          seen[nr][nc] = true
          stack.push([nr, nc])
        }
      }
    }
  }
  return count
}
`,python:`def num_islands(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != 1 or (r, c) in seen:
                continue
            count += 1
            stack = [(r, c)]
            seen.add((r, c))
            while stack:
                cr, cc = stack.pop()
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nr, nc = cr + dr, cc + dc
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in seen:
                        seen.add((nr, nc))
                        stack.append((nr, nc))
    return count
`},explanation:`Counting islands is counting connected components on a grid. Scan every cell; each unvisited land cell starts a new island, and an iterative DFS marks every land cell reachable from it so it is never counted again. The explicit stack avoids recursion limits on large islands.`,complexity:{time:`O(R * C)`,space:`O(R * C)`}},{id:`flood-fill`,title:`Flood Fill`,difficulty:`easy`,pattern:`Grid DFS or BFS`,topic:`swe-graphs`,tags:[`graph`,`grid`,`dfs`],prompt:'An image is a grid of integers, where each integer is a color. Starting from the pixel at row `sr`, column `sc`, perform a "paint bucket" fill: change that pixel and every pixel connected to it horizontally or vertically through pixels of the same original color to `color`.\n\nReturn the image after the fill. Modifying the input grid in place and returning it is fine.',examples:[{input:`image = [[1, 1, 1], [1, 1, 0], [1, 0, 1]], sr = 1, sc = 1, color = 2`,output:`[[2, 2, 2], [2, 2, 0], [2, 0, 1]]`,explain:`The bottom-right 1 is not connected to the start, because its only neighbors are 0s.`},{input:`image = [[0, 0, 0], [0, 0, 0]], sr = 0, sc = 0, color = 0`,output:`[[0, 0, 0], [0, 0, 0]]`}],constraints:[`1 <= rows, cols <= 50`,`0 <= image[r][c], color < 2^16`,`sr and sc are inside the image`],function:{javascript:`floodFill`,python:`flood_fill`},params:[`image`,`sr`,`sc`,`color`],starter:{javascript:`function floodFill(image, sr, sc, color) {
  // return the image after the fill
}
`,python:`def flood_fill(image, sr, sc, color):
    # return the image after the fill
    pass
`},tests:[{args:[[[1,1,1],[1,1,0],[1,0,1]],1,1,2],expected:[[2,2,2],[2,2,0],[2,0,1]]},{args:[[[0,0,0],[0,0,0]],0,0,0],expected:[[0,0,0],[0,0,0]]},{args:[[[5]],0,0,7],expected:[[7]]},{args:[[[1,2,1],[2,1,2],[1,2,1]],1,1,3],expected:[[1,2,1],[2,3,2],[1,2,1]],hidden:!0},{args:[[[3,3,3],[3,4,3],[3,3,3]],1,1,9],expected:[[3,3,3],[3,9,3],[3,3,3]],hidden:!0},{args:[[[3,3,3],[3,4,3],[3,3,3]],0,0,1],expected:[[1,1,1],[1,4,1],[1,1,1]],hidden:!0},{args:[[[0,1,1],[0,1,0],[1,1,0]],2,1,5],expected:[[0,5,5],[0,5,0],[5,5,0]],hidden:!0}],compare:`exact`,hints:[`Remember the original color of the start pixel. Only pixels with that color can be filled.`,`Run DFS or BFS from the start, recoloring each pixel and visiting its four neighbors that still have the original color.`,`If the new color equals the original color, there is nothing to do: return right away, or the search never knows which pixels are finished.`],solution:{javascript:`function floodFill(image, sr, sc, color) {
  const old = image[sr][sc]
  if (old === color) return image
  const rows = image.length
  const cols = image[0].length
  const stack = [[sr, sc]]
  image[sr][sc] = color
  while (stack.length) {
    const [r, c] = stack.pop()
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr
      const nc = c + dc
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && image[nr][nc] === old) {
        image[nr][nc] = color
        stack.push([nr, nc])
      }
    }
  }
  return image
}
`,python:`def flood_fill(image, sr, sc, color):
    old = image[sr][sc]
    if old == color:
        return image
    rows, cols = len(image), len(image[0])
    stack = [(sr, sc)]
    image[sr][sc] = color
    while stack:
        r, c = stack.pop()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and image[nr][nc] == old:
                image[nr][nc] = color
                stack.append((nr, nc))
    return image
`},explanation:`A flood fill is one graph traversal from the start pixel, where neighbors are the four adjacent pixels with the original color. Recoloring a pixel as soon as it is pushed doubles as marking it visited. The early return when the colors match prevents endless revisiting.`,complexity:{time:`O(R * C)`,space:`O(R * C) for the stack in the worst case`}},{id:`count-connected-components`,title:`Count Connected Components`,difficulty:`medium`,pattern:`DFS, BFS or union-find`,topic:`swe-graphs`,tags:[`graph`,`connected components`,`union-find`],prompt:"A network has `n` computers labeled `0` to `n - 1`. You are given `edges`, a list of undirected connections, where `[a, b]` means computers `a` and `b` are directly linked. The same link may appear more than once.\n\nReturn the number of connected components: separate groups in which every computer can reach every other one through links. A computer with no links is a group of its own.",examples:[{input:`n = 5, edges = [[0, 1], [1, 2], [3, 4]]`,output:`2`,explain:`The groups are {0, 1, 2} and {3, 4}.`},{input:`n = 4, edges = []`,output:`4`}],constraints:[`1 <= n <= 2000`,`0 <= edges.length <= 5000`,`0 <= a, b < n and a != b`],function:{javascript:`countComponents`,python:`count_components`},params:[`n`,`edges`],starter:{javascript:`function countComponents(n, edges) {
  // your code here
}
`,python:`def count_components(n, edges):
    # your code here
    pass
`},tests:[{args:[5,[[0,1],[1,2],[3,4]]],expected:2},{args:[5,[[0,1],[1,2],[2,3],[3,4]]],expected:1},{args:[4,[]],expected:4},{args:[1,[]],expected:1,hidden:!0},{args:[6,[[0,1],[1,2],[2,0],[3,4]]],expected:3,hidden:!0},{args:[7,[[6,5],[5,4],[0,1]]],expected:4,hidden:!0},{args:[3,[[0,1],[0,1],[1,0]]],expected:2,hidden:!0}],compare:`exact`,hints:[`Build an adjacency list with every edge in both directions, and make sure every computer has an entry even if it has no links.`,`Loop over all n computers. Each one you have not visited yet starts a new component: count it, then mark everything it can reach with DFS or BFS.`,`Alternatively, start with n groups in a union-find and subtract one for every union that joins two different groups.`],solution:{javascript:`function countComponents(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i)
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]
      x = parent[x]
    }
    return x
  }
  let groups = n
  for (const [a, b] of edges) {
    const ra = find(a)
    const rb = find(b)
    if (ra !== rb) {
      parent[rb] = ra
      groups--
    }
  }
  return groups
}
`,python:`def count_components(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    seen = [False] * n
    count = 0
    for start in range(n):
        if seen[start]:
            continue
        count += 1
        seen[start] = True
        stack = [start]
        while stack:
            node = stack.pop()
            for nxt in graph[node]:
                if not seen[nxt]:
                    seen[nxt] = True
                    stack.append(nxt)
    return count
`},explanation:`The Python solution builds an adjacency list and counts how many times the outer loop finds an unvisited computer, flooding each new component with an iterative DFS. The JavaScript solution shows the union-find alternative: start with n groups and subtract one for every edge that joins two different roots. Repeated edges are harmless in both.`,complexity:{time:`O(n + E)`,space:`O(n + E)`}},{id:`course-schedule`,title:`Course Schedule`,difficulty:`medium`,pattern:`Topological sort (Kahn)`,topic:`swe-graphs`,tags:[`graph`,`topological sort`,`cycle detection`],prompt:"There are `n` courses labeled `0` to `n - 1`. Each pair `[a, b]` in `pairs` means course `a` must be completed **before** course `b` can be taken.\n\nReturn `true` (`True` in Python) if it is possible to complete every course, and `false` if the rules make it impossible.",examples:[{input:`n = 2, pairs = [[0, 1]]`,output:`true`,explain:`Take course 0, then course 1.`},{input:`n = 2, pairs = [[0, 1], [1, 0]]`,output:`false`,explain:`Each course must come before the other.`}],constraints:[`1 <= n <= 2000`,`0 <= pairs.length <= 5000`,`0 <= a, b < n`],function:{javascript:`canFinish`,python:`can_finish`},params:[`n`,`pairs`],starter:{javascript:`function canFinish(n, pairs) {
  // pairs[i] = [a, b] means a must come before b
}
`,python:`def can_finish(n, pairs):
    # pairs[i] = [a, b] means a must come before b
    pass
`},tests:[{args:[2,[[0,1]]],expected:!0},{args:[2,[[0,1],[1,0]]],expected:!1},{args:[3,[]],expected:!0},{args:[4,[[0,1],[1,2],[2,3],[3,1]]],expected:!1,hidden:!0},{args:[5,[[0,1],[0,2],[1,3],[2,3],[3,4]]],expected:!0,hidden:!0},{args:[1,[[0,0]]],expected:!1,hidden:!0},{args:[6,[[0,1],[2,3],[4,5],[5,4]]],expected:!1,hidden:!0},{args:[3,[[0,1],[0,1]]],expected:!0,hidden:!0}],compare:`exact`,hints:[`Draw an arrow from a to b for every pair. When is it impossible to find an order? Think about cycles.`,`Count each course's in-degree (how many courses must come before it). Courses with in-degree 0 can be taken right away.`,`Run Kahn's algorithm: repeatedly take a course with in-degree 0 and lower the in-degree of the courses it unlocks. All courses can be finished exactly when every course gets taken.`],solution:{javascript:`function canFinish(n, pairs) {
  const graph = Array.from({ length: n }, () => [])
  const indegree = new Array(n).fill(0)
  for (const [a, b] of pairs) {
    graph[a].push(b)
    indegree[b]++
  }
  const queue = []
  for (let v = 0; v < n; v++) if (indegree[v] === 0) queue.push(v)
  let taken = 0
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head]
    taken++
    for (const nxt of graph[node]) {
      indegree[nxt]--
      if (indegree[nxt] === 0) queue.push(nxt)
    }
  }
  return taken === n
}
`,python:`from collections import deque

def can_finish(n, pairs):
    graph = [[] for _ in range(n)]
    indegree = [0] * n
    for a, b in pairs:
        graph[a].append(b)
        indegree[b] += 1
    queue = deque(v for v in range(n) if indegree[v] == 0)
    taken = 0
    while queue:
        node = queue.popleft()
        taken += 1
        for nxt in graph[node]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return taken == n
`},explanation:`The courses and rules form a directed graph, and every course can be finished exactly when that graph has no cycle. Kahn's algorithm repeatedly takes courses with no remaining prerequisites; courses on a cycle (or behind one) never reach in-degree 0, so fewer than n courses get taken. A self-rule such as [0, 0] is a cycle of length one.`,complexity:{time:`O(n + P) for P pairs`,space:`O(n + P)`}},{id:`shortest-path-in-grid`,title:`Shortest Path in a Grid`,difficulty:`medium`,pattern:`BFS on a grid`,topic:`swe-graphs`,tags:[`graph`,`grid`,`bfs`,`shortest path`],prompt:"You are given a grid where `0` is an open cell and `1` is a wall. You start in the top-left cell and want to reach the bottom-right cell, moving one step at a time up, down, left or right through open cells, without leaving the grid.\n\nReturn the minimum number of moves needed, or `-1` if the bottom-right cell cannot be reached (including when the start or the goal is a wall). In a 1 by 1 open grid you are already there, so the answer is `0`.",examples:[{input:`grid = [[0, 0, 0], [1, 1, 0], [0, 0, 0]]`,output:`4`,explain:`Right, right, down, down.`},{input:`grid = [[0, 1], [1, 0]]`,output:`-1`}],constraints:[`1 <= rows, cols <= 100`,`grid[r][c] is 0 or 1`],function:{javascript:`shortestPath`,python:`shortest_path`},params:[`grid`],starter:{javascript:`function shortestPath(grid) {
  // 0 = open, 1 = wall; return the number of moves or -1
}
`,python:`def shortest_path(grid):
    # 0 = open, 1 = wall; return the number of moves or -1
    pass
`},tests:[{args:[[[0,0,0],[1,1,0],[0,0,0]]],expected:4},{args:[[[0,1],[1,0]]],expected:-1},{args:[[[0]]],expected:0},{args:[[[1,0],[0,0]]],expected:-1,hidden:!0},{args:[[[0,0,0,0],[1,1,1,0],[0,0,0,0],[0,1,1,1],[0,0,0,0]]],expected:13,hidden:!0},{args:[[[0,0],[0,0]]],expected:2,hidden:!0},{args:[[[0,0,0],[0,1,0],[0,0,0]]],expected:4,hidden:!0},{args:[[[0,0,1],[1,0,1],[1,0,0]]],expected:4,hidden:!0},{args:[[[0,0,0],[0,0,1]]],expected:-1,hidden:!0}],compare:`exact`,hints:[`Every move costs the same, so the search that explores cells in order of distance finds the answer. Which one is that?`,`Run BFS from the top-left cell, storing each cell's distance (or processing the queue one level at a time). Mark cells visited when you push them.`,`Return the distance as soon as you reach the bottom-right cell; if the queue empties first, return -1. Check the start and goal for walls before you begin.`],solution:{javascript:`function shortestPath(grid) {
  const rows = grid.length
  const cols = grid[0].length
  if (grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) return -1
  const dist = grid.map((row) => row.map(() => -1))
  dist[0][0] = 0
  const queue = [[0, 0]]
  for (let head = 0; head < queue.length; head++) {
    const [r, c] = queue[head]
    if (r === rows - 1 && c === cols - 1) return dist[r][c]
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr
      const nc = c + dc
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue
      if (grid[nr][nc] === 1 || dist[nr][nc] !== -1) continue
      dist[nr][nc] = dist[r][c] + 1
      queue.push([nr, nc])
    }
  }
  return -1
}
`,python:`from collections import deque

def shortest_path(grid):
    rows, cols = len(grid), len(grid[0])
    if grid[0][0] == 1 or grid[rows - 1][cols - 1] == 1:
        return -1
    dist = {(0, 0): 0}
    queue = deque([(0, 0)])
    while queue:
        r, c = queue.popleft()
        if (r, c) == (rows - 1, cols - 1):
            return dist[(r, c)]
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 and (nr, nc) not in dist:
                dist[(nr, nc)] = dist[(r, c)] + 1
                queue.append((nr, nc))
    return -1
`},explanation:`Cells are vertices and open neighbors are edges, all of equal cost, so BFS from the start reaches every cell by a shortest route first. Recording each cell's distance when it is pushed also marks it visited. The first time the goal is popped, its distance is the answer; if the queue empties first, the goal is unreachable.`,complexity:{time:`O(R * C)`,space:`O(R * C)`}},{id:`task-order`,title:`Task Order`,difficulty:`medium`,pattern:`Topological sort (Kahn)`,topic:`swe-graphs`,tags:[`graph`,`topological sort`,`heap`],prompt:"You have `n` tasks labeled `0` to `n - 1`. Each pair `[a, b]` in `deps` means task `a` must be done **before** task `b`.\n\nReturn an order containing every task exactly once that respects all the rules. Many orders can be valid, so to make the answer unique, follow this rule: whenever several tasks are ready (all of their prerequisites are done), do the one with the **smallest label** first.\n\nIf no valid order exists because the rules contain a cycle, return an empty list.",examples:[{input:`n = 4, deps = [[0, 1], [1, 2], [0, 3]]`,output:`[0, 1, 2, 3]`,explain:`After 0 and 1, both 2 and 3 are ready; 2 is smaller, so it goes first.`},{input:`n = 3, deps = [[0, 1], [1, 2], [2, 0]]`,output:`[]`,explain:`The rules form a cycle.`}],constraints:[`1 <= n <= 1000`,`0 <= deps.length <= 5000`,`0 <= a, b < n`],function:{javascript:`taskOrder`,python:`task_order`},params:[`n`,`deps`],starter:{javascript:`function taskOrder(n, deps) {
  // deps[i] = [a, b] means a must be done before b
}
`,python:`def task_order(n, deps):
    # deps[i] = [a, b] means a must be done before b
    pass
`},tests:[{args:[4,[[0,1],[1,2],[0,3]]],expected:[0,1,2,3]},{args:[3,[]],expected:[0,1,2]},{args:[2,[[1,0]]],expected:[1,0]},{args:[3,[[0,1],[1,2],[2,0]]],expected:[],hidden:!0},{args:[6,[[5,2],[5,0],[4,0],[4,1],[2,3],[3,1]]],expected:[4,5,0,2,3,1],hidden:!0},{args:[1,[]],expected:[0],hidden:!0},{args:[5,[[3,1],[2,1],[1,0],[4,0]]],expected:[2,3,1,4,0],hidden:!0},{args:[4,[[0,1],[1,2],[2,1],[0,3]]],expected:[],hidden:!0}],compare:`exact`,hints:[`This is a topological sort. Count each task's in-degree, the number of rules that must happen before it.`,`Kahn's algorithm: keep the ready tasks (in-degree 0), take one, and lower the in-degree of the tasks it unblocks.`,`To always take the smallest ready label, keep the ready tasks in a min-heap instead of a plain queue. If fewer than n tasks come out, there is a cycle: return an empty list.`],solution:{javascript:`function taskOrder(n, deps) {
  const graph = Array.from({ length: n }, () => [])
  const indegree = new Array(n).fill(0)
  for (const [a, b] of deps) {
    graph[a].push(b)
    indegree[b]++
  }
  const ready = new Set()
  for (let v = 0; v < n; v++) if (indegree[v] === 0) ready.add(v)
  const order = []
  while (ready.size) {
    let node = Infinity
    for (const v of ready) if (v < node) node = v   // smallest ready label
    ready.delete(node)
    order.push(node)
    for (const nxt of graph[node]) {
      indegree[nxt]--
      if (indegree[nxt] === 0) ready.add(nxt)
    }
  }
  return order.length === n ? order : []
}
`,python:`import heapq

def task_order(n, deps):
    graph = [[] for _ in range(n)]
    indegree = [0] * n
    for a, b in deps:
        graph[a].append(b)
        indegree[b] += 1
    ready = [v for v in range(n) if indegree[v] == 0]
    heapq.heapify(ready)
    order = []
    while ready:
        node = heapq.heappop(ready)      # smallest ready label
        order.append(node)
        for nxt in graph[node]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                heapq.heappush(ready, nxt)
    return order if len(order) == n else []
`},explanation:`Kahn's algorithm with a min-heap of ready tasks instead of a plain queue, so the smallest available label is always taken next and the order is unique. If a cycle exists, its tasks never become ready and the order comes out short, so return an empty list. The JavaScript version scans the ready set for its minimum, which is simpler and fine for these sizes; a heap makes it O((V + E) log V).`,complexity:{time:`O((V + E) log V) with a heap`,space:`O(V + E)`}},{id:`rotting-oranges`,title:`Rotting Oranges`,difficulty:`medium`,pattern:`Multi-source BFS`,topic:`swe-graphs`,tags:[`graph`,`breadth-first search`,`matrix`],prompt:"A crate of oranges is a grid where `0` is an empty cell, `1` is a fresh orange and `2` is a rotten one. Every minute, each fresh orange that is directly above, below, left or right of a rotten orange becomes rotten.\n\nReturn the number of minutes until no fresh orange is left, or `-1` if some fresh orange can never rot. If there are no fresh oranges at the start, return `0`.",examples:[{input:`grid = [[2, 1, 1], [1, 1, 0], [0, 1, 1]]`,output:`4`,explain:`The rot spreads one ring per minute and reaches the bottom-right orange after 4 minutes.`},{input:`grid = [[2, 1, 0], [0, 1, 1], [1, 0, 1]]`,output:`-1`,explain:`The orange in the bottom-left corner has only empty cells beside it, so the rot never reaches it.`}],constraints:[`1 <= rows, cols <= 10`,`Each cell is 0, 1 or 2`],function:{javascript:`minutesToRot`,python:`minutes_to_rot`},params:[`grid`],starter:{javascript:`function minutesToRot(grid) {
  // your code here
}
`,python:`def minutes_to_rot(grid):
    # your code here
    pass
`},tests:[{args:[[[2,1,1],[1,1,0],[0,1,1]]],expected:4},{args:[[[2,1,0],[0,1,1],[1,0,1]]],expected:-1},{args:[[[0,2]]],expected:0},{args:[[[0]]],expected:0,hidden:!0},{args:[[[1]]],expected:-1,hidden:!0},{args:[[[2,2],[2,2]]],expected:0,hidden:!0},{args:[[[2,1,1,1,1,1,2]]],expected:3,hidden:!0},{args:[[[1,1,1],[1,2,1],[1,1,1]]],expected:2,hidden:!0},{args:[[[0,1,1,0,1,1,1],[1,0,1,1,1,1,0],[1,0,1,2,1,1,0],[1,1,0,1,1,1,1],[1,2,0,1,0,2,1],[1,1,1,0,1,1,1]]],expected:5,hidden:!0},{args:[[[2,0,2,1,2],[2,1,1,1,0],[0,1,1,1,1],[1,1,2,1,1],[2,1,2,1,1]]],expected:3,hidden:!0}],compare:`exact`,hints:[`Running a separate BFS from each rotten orange overcounts, because the rot spreads from all of them at once.`,`Put every rotten orange in the queue before you start, then run BFS level by level. Each level of the queue is one minute.`,`Count the fresh oranges first and decrease the count whenever one rots. If the queue empties while fresh oranges remain, return -1.`],solution:{javascript:`function minutesToRot(grid) {
  const rows = grid.length
  const cols = grid[0].length
  let queue = []
  let fresh = 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) queue.push([r, c]) // every rotten orange is a starting point
      else if (grid[r][c] === 1) fresh++
    }
  }
  let minutes = 0
  while (queue.length > 0 && fresh > 0) {
    const next = []
    for (const [r, c] of queue) {
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = r + dr
        const nc = c + dc
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2
          fresh--
          next.push([nr, nc])
        }
      }
    }
    queue = next // one level of BFS = one minute
    minutes++
  }
  return fresh === 0 ? minutes : -1
}
`,python:`from collections import deque


def minutes_to_rot(grid):
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))        # every rotten orange is a starting point
            elif grid[r][c] == 1:
                fresh += 1
    minutes = 0
    while queue and fresh > 0:
        for _ in range(len(queue)):         # one level of BFS = one minute
            r, c = queue.popleft()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))
        minutes += 1
    return minutes if fresh == 0 else -1
`},explanation:`Starting BFS with every source already in the queue makes level k contain exactly the oranges that rot at minute k, because BFS from many sources behaves like BFS from one imaginary source joined to all of them. Marking an orange rotten when it is enqueued prevents double counting. Stopping when fresh reaches 0 avoids counting an extra minute for the last level, and leftover fresh oranges mean some were unreachable.`,complexity:{time:`O(rows * cols)`,space:`O(rows * cols) for the queue`}},{id:`pacific-atlantic`,title:`Rain Flow to Two Oceans`,difficulty:`medium`,pattern:`Reverse search from the borders`,topic:`swe-graphs`,tags:[`graph`,`depth-first search`,`breadth-first search`,`matrix`],prompt:"An island is mapped as a grid of land `heights`. The Pacific Ocean touches the island's top and left edges, and the Atlantic touches its bottom and right edges.\n\nRain on a cell can flow to a directly adjacent cell (up, down, left or right) whose height is less than or equal to the current one, and from any edge cell straight into the ocean on that edge. Return the coordinates `[row, col]` of every cell from which rain can reach both oceans, in any order.",examples:[{input:`heights = [[1, 2, 3], [8, 9, 4], [7, 6, 5]]`,output:`[[0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]]`,explain:`The peak 9 can drain both ways. The top-left 1 and the 2 beside it reach only the Pacific, because every other neighbor is higher.`},{input:`heights = [[5]]`,output:`[[0, 0]]`,explain:`A single cell touches every edge.`}],constraints:[`1 <= rows, cols <= 50`,`0 <= heights[r][c] <= 10^5`],function:{javascript:`pacificAtlantic`,python:`pacific_atlantic`},params:[`heights`],starter:{javascript:`function pacificAtlantic(heights) {
  // your code here
}
`,python:`def pacific_atlantic(heights):
    # your code here
    pass
`},tests:[{args:[[[1,2,3],[8,9,4],[7,6,5]]],expected:[[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]]},{args:[[[5]]],expected:[[0,0]]},{args:[[[3,3,3],[3,3,3]]],expected:[[0,0],[0,1],[0,2],[1,0],[1,1],[1,2]],hidden:!0},{args:[[[1,2,1,3]]],expected:[[0,0],[0,1],[0,2],[0,3]],hidden:!0},{args:[[[4],[1],[5]]],expected:[[0,0],[1,0],[2,0]],hidden:!0},{args:[[[1,1,1],[1,0,1],[1,1,1]]],expected:[[0,0],[0,1],[0,2],[1,0],[1,2],[2,0],[2,1],[2,2]],hidden:!0},{args:[[[7,8,1,6,8],[7,1,9,4,3],[4,9,9,4,5],[6,1,2,9,3],[4,1,5,1,7]]],expected:[[0,3],[0,4],[1,2],[2,1],[2,2],[3,0],[4,0]],hidden:!0},{args:[[[2,4,2,5],[3,8,9,5],[4,3,6,0],[1,0,9,8],[7,2,3,7],[8,1,9,3]]],expected:[[0,3],[1,2],[1,3],[4,0],[5,0]],hidden:!0}],compare:`unordered`,hints:[`Searching downhill from every cell repeats a lot of work. Turn the question around: which cells can each ocean reach if water flows uphill from it?`,`Start a BFS or DFS from every Pacific edge cell and move to neighbors that are at least as high. Do the same from the Atlantic edges.`,`The answer is the set of cells reached by both searches.`],solution:{javascript:`function pacificAtlantic(heights) {
  const rows = heights.length
  const cols = heights[0].length
  // Mark every cell that can drain into the ocean whose edge cells are in starts.
  const reach = (starts) => {
    const seen = Array.from({ length: rows }, () => new Array(cols).fill(false))
    const stack = []
    for (const [r, c] of starts) {
      if (!seen[r][c]) {
        seen[r][c] = true
        stack.push([r, c])
      }
    }
    while (stack.length > 0) {
      const [r, c] = stack.pop()
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = r + dr
        const nc = c + dc
        // walk uphill: water could flow from (nr, nc) down to (r, c)
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !seen[nr][nc] && heights[nr][nc] >= heights[r][c]) {
          seen[nr][nc] = true
          stack.push([nr, nc])
        }
      }
    }
    return seen
  }
  const pacificStarts = []
  const atlanticStarts = []
  for (let r = 0; r < rows; r++) {
    pacificStarts.push([r, 0])
    atlanticStarts.push([r, cols - 1])
  }
  for (let c = 0; c < cols; c++) {
    pacificStarts.push([0, c])
    atlanticStarts.push([rows - 1, c])
  }
  const pacific = reach(pacificStarts)
  const atlantic = reach(atlanticStarts)
  const out = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) if (pacific[r][c] && atlantic[r][c]) out.push([r, c])
  }
  return out
}
`,python:`def pacific_atlantic(heights):
    rows, cols = len(heights), len(heights[0])

    def reach(starts):
        # Every cell that can drain into the ocean whose edge cells are in starts.
        seen = set(starts)
        stack = list(seen)
        while stack:
            r, c = stack.pop()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                # walk uphill: water could flow from (nr, nc) down to (r, c)
                if (0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen
                        and heights[nr][nc] >= heights[r][c]):
                    seen.add((nr, nc))
                    stack.append((nr, nc))
        return seen

    pacific = reach([(r, 0) for r in range(rows)] + [(0, c) for c in range(cols)])
    atlantic = reach([(r, cols - 1) for r in range(rows)] + [(rows - 1, c) for c in range(cols)])
    return [[r, c] for r in range(rows) for c in range(cols) if (r, c) in pacific and (r, c) in atlantic]
`},explanation:`Asking "where can this cell's water go?" for every cell costs a full search per cell. Reversing the flow asks "which cells can drain into this ocean?" once per ocean: start from all of its edge cells together (a multi-source search) and step to neighbors that are at least as high. Each search visits every cell at most once, and the answer is the overlap of the two visited sets.`,complexity:{time:`O(rows * cols)`,space:`O(rows * cols)`}},{id:`network-delay-time`,title:`Network Delay Time`,difficulty:`medium`,pattern:`Dijkstra's algorithm with a min-heap`,topic:`swe-graphs`,tags:[`graph`,`heap`,`shortest path`],prompt:"A network has `n` nodes labeled `1` to `n`. Each entry of `times` is `[u, v, w]`: a signal sent from `u` reaches `v` after `w` time units. Links are one-way and `w` is never negative.\n\nA signal starts at node `k`. Return how long it takes until every node has received it, or `-1` if some node never does.",examples:[{input:`times = [[1, 2, 4], [1, 3, 1], [3, 2, 2], [2, 4, 1]], n = 4, k = 1`,output:`4`,explain:`Node 2 is reached faster through 3 (1 + 2 = 3) than directly (4), so node 4 hears it at time 4, the last of all.`},{input:`times = [[1, 2, 1]], n = 3, k = 1`,output:`-1`,explain:`Nothing links to node 3.`}],constraints:[`1 <= n <= 100`,`0 <= times.length <= 6000`,`1 <= u, v, k <= n, u != v`,`0 <= w <= 100`],function:{javascript:`networkDelay`,python:`network_delay`},params:[`times`,`n`,`k`],starter:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function networkDelay(times, n, k) {
  // your code here
}
`,python:`import heapq

def network_delay(times, n, k):
    # your code here
    pass
`},tests:[{args:[[[1,2,4],[1,3,1],[3,2,2],[2,4,1]],4,1],expected:4},{args:[[[1,2,1]],3,1],expected:-1},{args:[[],1,1],expected:0,hidden:!0},{args:[[[1,2,5],[1,2,2]],2,1],expected:2,hidden:!0},{args:[[[2,1,3]],2,1],expected:-1,hidden:!0},{args:[[[3,1,2],[1,2,0],[2,3,7]],3,3],expected:2,hidden:!0},{args:[[[1,2,1],[2,3,1],[3,4,1],[1,4,10]],4,1],expected:3,hidden:!0},{args:[[[7,6,7],[8,6,3],[5,1,3],[3,1,7],[5,1,2],[5,7,8],[6,4,3],[8,1,0],[2,7,7],[5,2,5],[3,7,9],[1,7,9],[6,1,1],[6,2,6],[2,1,7],[5,7,6],[2,6,0],[2,3,6],[2,5,4],[4,3,8]],8,1],expected:-1,hidden:!0},{args:[[[4,10,2],[4,8,4],[8,5,3],[4,2,9],[4,1,6],[5,9,8],[8,7,9],[7,6,7],[2,3,3],[2,1,4],[4,7,4],[4,5,8],[7,4,2],[1,4,0],[1,8,6],[2,9,7],[3,5,0],[8,4,9],[3,4,4],[2,4,9],[9,3,7],[9,3,4],[1,10,7],[1,6,6],[5,3,5],[10,5,6],[8,2,2],[5,7,4],[8,3,7]],10,4],expected:13,hidden:!0}],compare:`exact`,hints:[`The time for every node to hear the signal is the largest of the shortest travel times from k. With weighted edges, plain BFS does not find shortest times.`,`Dijkstra: keep a min-heap of (time, node). Pop the earliest; the first time a node is popped, its time is final. Push its neighbors with time + w.`,`Skip a popped node that is already final. At the end, if fewer than n nodes were reached, return -1; otherwise return the largest final time.`],solution:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function networkDelay(times, n, k) {
  const adj = Array.from({ length: n + 1 }, () => [])
  for (const [u, v, w] of times) adj[u].push([v, w])
  const done = new Map() // node -> final shortest time
  const heap = new MinHeap((a, b) => a[0] - b[0]) // [time, node], earliest first
  heap.push([0, k])
  while (heap.size > 0) {
    const [time, node] = heap.pop()
    if (done.has(node)) continue // already settled with an earlier time
    done.set(node, time)
    for (const [next, w] of adj[node]) {
      if (!done.has(next)) heap.push([time + w, next])
    }
  }
  return done.size === n ? Math.max(...done.values()) : -1
}
`,python:`import heapq


def network_delay(times, n, k):
    adj = [[] for _ in range(n + 1)]
    for u, v, w in times:
        adj[u].append((v, w))
    done = {}                           # node -> final shortest time
    heap = [(0, k)]                     # (time, node), earliest first
    while heap:
        time, node = heapq.heappop(heap)
        if node in done:
            continue                    # already settled with an earlier time
        done[node] = time
        for nxt, w in adj[node]:
            if nxt not in done:
                heapq.heappush(heap, (time + w, nxt))
    return max(done.values()) if len(done) == n else -1
`},explanation:`Dijkstra's algorithm always expands the closest unsettled node. Because no edge is negative, nothing popped later can offer a shorter route to a node already popped, so its time is final. Stale heap entries are skipped with the done check instead of being deleted. The answer is the largest final time, or -1 when some node was never reached. With E edges the heap sees O(E) pushes, for O(E log E) total.`,complexity:{time:`O(E log E) for E links`,space:`O(n + E)`}}],de={set:g,title:_,challenges:v},fe=e({challenges:()=>x,default:()=>pe,set:()=>y,title:()=>b}),y=`greedy-intervals`,b=`Greedy and intervals`,x=[{id:`maximum-subarray`,title:`Maximum Subarray`,difficulty:`medium`,pattern:`Kadane's algorithm`,topic:`swe-greedy-intervals`,tags:[`array`,`greedy`,`dynamic programming`],prompt:`Given a non-empty list of integers \`nums\`, return the largest sum of any **non-empty** run of consecutive elements.

If every number is negative, the answer is the largest single number.`,examples:[{input:`nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]`,output:`6`,explain:`The run [4, -1, 2, 1] adds up to 6.`},{input:`nums = [-3, -1, -2]`,output:`-1`}],constraints:[`1 <= nums.length <= 10^5`,`-10^4 <= nums[i] <= 10^4`],function:{javascript:`maxSubArray`,python:`max_sub_array`},params:[`nums`],starter:{javascript:`function maxSubArray(nums) {
  // your code here
}
`,python:`def max_sub_array(nums):
    # your code here
    pass
`},tests:[{args:[[-2,1,-3,4,-1,2,1,-5,4]],expected:6},{args:[[-3,-1,-2]],expected:-1},{args:[[1]],expected:1},{args:[[5,4,-1,7,8]],expected:23,hidden:!0},{args:[[-5]],expected:-5,hidden:!0},{args:[[-2,-3,4,-1,-2,1,5,-3]],expected:7,hidden:!0},{args:[[0,-1,0]],expected:0,hidden:!0},{args:[[-2,25,5,24,29,19,-1,-2,2,24,7,-18,-19,21,2,0,10,9,20,-19]],expected:157,hidden:!0}],compare:`exact`,hints:[`Brute force over every start and end is O(n^2). Instead, ask: what is the best run that ends exactly at index i?`,`That best run either extends the best run ending at i - 1 or starts fresh at nums[i]: cur = max(x, cur + x).`,`Track the best cur seen so far, and start both values at nums[0], not 0, so an all-negative list works.`],solution:{javascript:`function maxSubArray(nums) {
  let cur = nums[0]
  let best = nums[0]
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i])
    best = Math.max(best, cur)
  }
  return best
}
`,python:`def max_sub_array(nums):
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)      # extend the run, or start fresh at x
        best = max(best, cur)
    return best
`},explanation:`Kadane's algorithm keeps cur, the best sum of a run ending at the current index. A run with a negative total can only lower what follows, so cur restarts at x whenever cur + x < x. The answer is the best cur seen anywhere. Starting from nums[0] keeps the run non-empty.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`jump-game`,title:`Jump Game`,difficulty:`medium`,pattern:`Greedy farthest reach`,topic:`swe-greedy-intervals`,tags:[`array`,`greedy`],prompt:"You start at index 0 of a list of non-negative integers `nums`. From index `i` you may jump forward by any distance from 1 up to `nums[i]`. Return `true` if you can reach the last index, otherwise `false` (`True` or `False` in Python).",examples:[{input:`nums = [2, 3, 1, 1, 4]`,output:`true`,explain:`Jump 1 step to index 1, then 3 steps to the end.`},{input:`nums = [3, 2, 1, 0, 4]`,output:`false`,explain:`Every route lands on index 3, which allows no jump.`}],constraints:[`1 <= nums.length <= 10^4`,`0 <= nums[i] <= 10^5`],function:{javascript:`canJump`,python:`can_jump`},params:[`nums`],starter:{javascript:`function canJump(nums) {
  // your code here
}
`,python:`def can_jump(nums):
    # your code here
    pass
`},tests:[{args:[[2,3,1,1,4]],expected:!0},{args:[[3,2,1,0,4]],expected:!1},{args:[[0]],expected:!0},{args:[[2,0,0]],expected:!0,hidden:!0},{args:[[1,0,1,0]],expected:!1,hidden:!0},{args:[[0,1]],expected:!1,hidden:!0},{args:[[5,0,0,0,0,0]],expected:!0,hidden:!0},{args:[[1,2,0,1,0,2]],expected:!1,hidden:!0},{args:[[0,3,2,1,0,0,3,3,1,0,0,0]],expected:!1,hidden:!0}],compare:`exact`,hints:[`If you can reach index j, you can also reach every index before it. So what single number describes everything reachable?`,`Scan left to right, keeping farthest = the largest index reachable so far, updated with i + nums[i].`,`If you ever reach an index i with i > farthest, it is unreachable and so is the end.`],solution:{javascript:`function canJump(nums) {
  let farthest = 0
  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false
    farthest = Math.max(farthest, i + nums[i])
    if (farthest >= nums.length - 1) return true
  }
  return true
}
`,python:`def can_jump(nums):
    farthest = 0
    for i, step in enumerate(nums):
        if i > farthest:          # a gap: i is unreachable
            return False
        farthest = max(farthest, i + step)
        if farthest >= len(nums) - 1:
            return True
    return True
`},explanation:`The reachable indexes always form one unbroken stretch from 0 to farthest, because any jump may be shorter than its maximum. A single scan extends that stretch with i + nums[i] and fails as soon as it meets an index beyond it.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`merge-intervals`,title:`Merge Intervals`,difficulty:`medium`,pattern:`Sort by start, then sweep`,topic:`swe-greedy-intervals`,tags:[`array`,`intervals`,`sorting`],prompt:"Given a list of closed intervals `intervals`, where each is `[start, end]` with `start <= end`, merge every group of overlapping intervals into one interval. Intervals that only touch, such as `[1, 4]` and `[4, 5]`, also merge.\n\nReturn the merged intervals sorted by start. The input is not necessarily sorted.",examples:[{input:`intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]`,output:`[[1, 6], [8, 10], [15, 18]]`,explain:`[1, 3] and [2, 6] overlap, so they become [1, 6].`},{input:`intervals = [[1, 4], [4, 5]]`,output:`[[1, 5]]`}],constraints:[`1 <= intervals.length <= 10^4`,`0 <= start <= end <= 10^4`],function:{javascript:`merge`,python:`merge`},params:[`intervals`],starter:{javascript:`function merge(intervals) {
  // your code here
}
`,python:`def merge(intervals):
    # your code here
    pass
`},tests:[{args:[[[1,3],[2,6],[8,10],[15,18]]],expected:[[1,6],[8,10],[15,18]]},{args:[[[1,4],[4,5]]],expected:[[1,5]]},{args:[[[8,10],[1,3],[2,6]]],expected:[[1,6],[8,10]]},{args:[[[1,4],[2,3]]],expected:[[1,4]],hidden:!0},{args:[[[5,7]]],expected:[[5,7]],hidden:!0},{args:[[[1,4],[0,4]]],expected:[[0,4]],hidden:!0},{args:[[[1,4],[0,0]]],expected:[[0,0],[1,4]],hidden:!0},{args:[[[2,3],[4,5],[6,7],[8,9],[1,10]]],expected:[[1,10]],hidden:!0},{args:[[[2,3],[15,19],[1,7],[29,31],[28,32],[12,16],[14,19],[18,21],[0,5],[5,8]]],expected:[[0,8],[12,21],[28,32]],hidden:!0}],compare:`exact`,hints:[`Sort the intervals by start. Then an interval can only overlap the block you are currently building.`,`Keep a result list. If the next interval starts at or before the last block's end, extend that block; otherwise append a new block.`,`When extending, use the larger of the two ends: an interval can sit entirely inside the current block. In JavaScript, sort with (a, b) => a[0] - b[0].`],solution:{javascript:`function merge(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0])
  const merged = [[...sorted[0]]]
  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i]
    const last = merged[merged.length - 1]
    if (start <= last[1]) last[1] = Math.max(last[1], end)
    else merged.push([start, end])
  }
  return merged
}
`,python:`def merge(intervals):
    intervals = sorted(intervals, key=lambda iv: iv[0])
    merged = [intervals[0][:]]
    for start, end in intervals[1:]:
        last = merged[-1]
        if start <= last[1]:
            last[1] = max(last[1], end)
        else:
            merged.append([start, end])
    return merged
`},explanation:`Sorting by start guarantees that every finished block ends before the current block begins, so each new interval only needs to be compared with the last block. Overlapping intervals extend that block's end with max (to handle contained intervals); others start a new block.`,complexity:{time:`O(n log n) for the sort`,space:`O(n) for the sorted copy and the output`}},{id:`insert-interval`,title:`Insert Interval`,difficulty:`medium`,pattern:`Interval sweep in three phases`,topic:`swe-greedy-intervals`,tags:[`array`,`intervals`],prompt:"`intervals` is a list of closed intervals `[start, end]`, sorted by start, with no two overlapping or touching. Insert `newInterval` into it and return the resulting list, still sorted and with every overlap merged. Intervals that touch after the insert, such as `[1, 2]` and `[2, 4]`, merge.\n\nTry to do it in one pass, without sorting.",examples:[{input:`intervals = [[1, 3], [6, 9]], newInterval = [2, 5]`,output:`[[1, 5], [6, 9]]`},{input:`intervals = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], newInterval = [4, 8]`,output:`[[1, 2], [3, 10], [12, 16]]`,explain:`[4, 8] overlaps [3, 5], [6, 7] and [8, 10].`}],constraints:[`0 <= intervals.length <= 10^4`,`0 <= start <= end <= 10^5`,`intervals is sorted by start and has no overlaps`],function:{javascript:`insert`,python:`insert`},params:[`intervals`,`newInterval`],starter:{javascript:`function insert(intervals, newInterval) {
  // your code here
}
`,python:`def insert(intervals, new_interval):
    # your code here
    pass
`},tests:[{args:[[[1,3],[6,9]],[2,5]],expected:[[1,5],[6,9]]},{args:[[[1,2],[3,5],[6,7],[8,10],[12,16]],[4,8]],expected:[[1,2],[3,10],[12,16]]},{args:[[],[5,7]],expected:[[5,7]]},{args:[[[1,5]],[6,8]],expected:[[1,5],[6,8]],hidden:!0},{args:[[[3,5]],[1,2]],expected:[[1,2],[3,5]],hidden:!0},{args:[[[1,5]],[2,3]],expected:[[1,5]],hidden:!0},{args:[[[1,2]],[2,4]],expected:[[1,4]],hidden:!0},{args:[[[1,2],[5,6],[9,10]],[0,11]],expected:[[0,11]],hidden:!0},{args:[[[1,2],[5,6]],[3,4]],expected:[[1,2],[3,4],[5,6]],hidden:!0}],compare:`exact`,hints:[`The list is already sorted, so no sort is needed. Think of the output in three parts: before, overlapping, after.`,`First copy every interval whose end is less than the new start. Then, while an interval's start is at most the new end, absorb it into the new interval with min and max.`,`Append the widened new interval once, then copy everything that is left.`],solution:{javascript:`function insert(intervals, newInterval) {
  const result = []
  let [start, end] = newInterval
  let i = 0
  const n = intervals.length
  while (i < n && intervals[i][1] < start) result.push(intervals[i++])
  while (i < n && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0])
    end = Math.max(end, intervals[i][1])
    i++
  }
  result.push([start, end])
  while (i < n) result.push(intervals[i++])
  return result
}
`,python:`def insert(intervals, new_interval):
    result, i, n = [], 0, len(intervals)
    start, end = new_interval
    while i < n and intervals[i][1] < start:     # ends before the new one
        result.append(intervals[i])
        i += 1
    while i < n and intervals[i][0] <= end:      # overlaps: absorb it
        start = min(start, intervals[i][0])
        end = max(end, intervals[i][1])
        i += 1
    result.append([start, end])
    result.extend(intervals[i:])                 # everything after
    return result
`},explanation:`Because the input is sorted and clean, one pass in three phases is enough: copy intervals that end before the new one starts, absorb every interval that starts no later than the new one ends (widening it with min and max), append it, then copy the rest. Empty lists and inserts at either end fall out of the same loops.`,complexity:{time:`O(n)`,space:`O(n) for the output`}},{id:`non-overlapping-intervals`,title:`Non-overlapping Intervals`,difficulty:`medium`,pattern:`Greedy by earliest end`,topic:`swe-greedy-intervals`,tags:[`array`,`intervals`,`greedy`,`sorting`],prompt:"Given a list of intervals `[start, end]` with `start < end`, return the **fewest** intervals you must remove so that no two of the remaining intervals overlap.\n\nIntervals that only touch, such as `[1, 2]` and `[2, 3]`, do **not** overlap.",examples:[{input:`intervals = [[1, 2], [2, 3], [3, 4], [1, 3]]`,output:`1`,explain:`Remove [1, 3]; the rest only touch.`},{input:`intervals = [[1, 2], [1, 2], [1, 2]]`,output:`2`}],constraints:[`0 <= intervals.length <= 10^5`,`-5 * 10^4 <= start < end <= 5 * 10^4`],function:{javascript:`eraseOverlapIntervals`,python:`erase_overlap_intervals`},params:[`intervals`],starter:{javascript:`function eraseOverlapIntervals(intervals) {
  // your code here
}
`,python:`def erase_overlap_intervals(intervals):
    # your code here
    pass
`},tests:[{args:[[[1,2],[2,3],[3,4],[1,3]]],expected:1},{args:[[[1,2],[1,2],[1,2]]],expected:2},{args:[[[1,2],[2,3]]],expected:0},{args:[[]],expected:0,hidden:!0},{args:[[[1,100],[11,22],[1,11],[2,12]]],expected:2,hidden:!0},{args:[[[1,10],[2,3],[4,5]]],expected:1,hidden:!0},{args:[[[0,2],[1,3],[2,4],[3,5],[4,6]]],expected:2,hidden:!0},{args:[[[-5,-1],[-3,0],[0,4]]],expected:1,hidden:!0},{args:[[[20,25],[13,15],[22,27],[10,14],[16,21],[0,2],[18,20],[12,14],[27,32],[12,14],[30,31]]],expected:6,hidden:!0}],compare:`exact`,hints:[`Removing the fewest is the same as keeping the most. Which interval is always safe to keep first?`,`Sort by end time. The interval that ends first leaves the most room for the others.`,`Keep an interval when its start is at or after the end of the last kept one; the answer is the total minus the number kept.`],solution:{javascript:`function eraseOverlapIntervals(intervals) {
  const sorted = [...intervals].sort((a, b) => a[1] - b[1])
  let kept = 0
  let lastEnd = -Infinity
  for (const [start, end] of sorted) {
    if (start >= lastEnd) {
      kept++
      lastEnd = end
    }
  }
  return sorted.length - kept
}
`,python:`def erase_overlap_intervals(intervals):
    intervals = sorted(intervals, key=lambda iv: iv[1])   # sort by end
    kept, last_end = 0, float("-inf")
    for start, end in intervals:
        if start >= last_end:
            kept += 1
            last_end = end
    return len(intervals) - kept
`},explanation:`This is interval scheduling in disguise: remove as few as possible by keeping as many as possible. Sort by end and keep every interval that starts at or after the last kept end. The exchange argument: the earliest-ending interval can replace the first interval of any optimal selection without creating a conflict. Sorting by start or by length fails on inputs such as [[1, 10], [2, 3], [4, 5]].`,complexity:{time:`O(n log n) for the sort`,space:`O(n) for the sorted copy`}},{id:`meeting-rooms-ii`,title:`Meeting Rooms Needed`,difficulty:`medium`,pattern:`Sweep over sorted start and end times`,topic:`swe-greedy-intervals`,tags:[`intervals`,`sorting`,`greedy`,`heap`],prompt:"Each entry of `intervals` is a meeting `[start, end]` that occupies a room from `start` up to, but not including, `end`. A meeting that ends at 10 frees its room in time for one that starts at 10. Return the smallest number of rooms that lets every meeting take place.",examples:[{input:`intervals = [[9, 12], [10, 11], [11, 13], [12, 14]]`,output:`2`,explain:`At any moment at most two meetings overlap, and rooms are reused as soon as a meeting ends.`},{input:`intervals = [[1, 5], [2, 6], [3, 7]]`,output:`3`,explain:`All three are running at time 3.`}],constraints:[`0 <= intervals.length <= 10^4`,`0 <= start < end <= 10^6`],function:{javascript:`minMeetingRooms`,python:`min_meeting_rooms`},params:[`intervals`],starter:{javascript:`function minMeetingRooms(intervals) {
  // your code here
}
`,python:`def min_meeting_rooms(intervals):
    # your code here
    pass
`},tests:[{args:[[[9,12],[10,11],[11,13],[12,14]]],expected:2},{args:[[[1,5],[2,6],[3,7]]],expected:3},{args:[[]],expected:0,hidden:!0},{args:[[[4,9]]],expected:1,hidden:!0},{args:[[[1,2],[2,3],[3,4]]],expected:1,hidden:!0},{args:[[[1,4],[1,4],[1,4]]],expected:3,hidden:!0},{args:[[[7,10],[2,4]]],expected:1,hidden:!0},{args:[[[0,30],[5,10],[15,20],[10,15]]],expected:2,hidden:!0},{args:[[[16,21],[4,11],[30,33],[17,26],[2,11],[27,31],[20,25],[6,18],[9,19],[16,28],[18,20],[36,40],[38,43],[23,28],[28,36]]],expected:5,hidden:!0}],compare:`exact`,hints:[`The number of rooms needed is the largest number of meetings running at the same moment.`,`Sort the start times and the end times separately. Walk through the starts in order; before counting a new start, release every meeting whose end time is at or before it.`,`Equivalently, keep a min-heap of end times for the rooms in use: if the earliest end is at or before the new start, reuse that room, otherwise open a new one. The heap's size at the end is the answer.`],solution:{javascript:`function minMeetingRooms(intervals) {
  const starts = intervals.map((m) => m[0]).sort((a, b) => a - b)
  const ends = intervals.map((m) => m[1]).sort((a, b) => a - b)
  let rooms = 0
  let best = 0
  let j = 0
  for (const s of starts) {
    while (j < ends.length && ends[j] <= s) { // meetings over by now free their rooms
      rooms--
      j++
    }
    rooms++
    best = Math.max(best, rooms)
  }
  return best
}
`,python:`def min_meeting_rooms(intervals):
    starts = sorted(s for s, _ in intervals)
    ends = sorted(e for _, e in intervals)
    rooms = best = 0
    j = 0
    for s in starts:
        while j < len(ends) and ends[j] <= s:   # meetings over by now free their rooms
            rooms -= 1
            j += 1
        rooms += 1
        best = max(best, rooms)
    return best
`},explanation:`The room count equals the peak number of simultaneous meetings, and that peak always happens at some start time. Sorting starts and ends separately turns the problem into a sweep: each start opens a room after every end at or before it has closed one. Using <= is what lets a meeting starting at 10 reuse a room freed at 10. The min-heap of end times is the other common answer and also runs in O(n log n).`,complexity:{time:`O(n log n)`,space:`O(n)`}}],pe={set:y,title:b,challenges:x},me=e({challenges:()=>w,default:()=>he,set:()=>S,title:()=>C}),S=`hash-maps`,C=`Hash maps and sets`,w=[{id:`two-sum`,title:`Two Sum`,difficulty:`easy`,pattern:`Hash map lookup`,topic:`swe-hash-maps`,tags:[`array`,`hash map`],prompt:"Given an array of integers `nums` and an integer `target`, return the indexes of the two numbers that add up to `target`.\n\nEvery input has exactly one solution, and you may not use the same element twice. Return the smaller index first.",examples:[{input:`nums = [2, 7, 11, 15], target = 9`,output:`[0, 1]`,explain:`2 + 7 = 9`},{input:`nums = [3, 2, 4], target = 6`,output:`[1, 2]`,explain:`2 + 4 = 6. Using 3 twice is not allowed.`}],constraints:[`2 <= nums.length <= 10^4`,`-10^9 <= nums[i], target <= 10^9`,`Exactly one valid answer exists`],function:{javascript:`twoSum`,python:`two_sum`},params:[`nums`,`target`],starter:{javascript:`function twoSum(nums, target) {
  // your code here
}
`,python:`def two_sum(nums, target):
    # your code here
    pass
`},tests:[{args:[[2,7,11,15],9],expected:[0,1]},{args:[[3,2,4],6],expected:[1,2]},{args:[[3,3],6],expected:[0,1]},{args:[[-3,4,3,90],0],expected:[0,2],hidden:!0},{args:[[1,5,9,14],23],expected:[2,3],hidden:!0},{args:[[0,4,3,0],0],expected:[0,3],hidden:!0}],compare:`exact`,hints:[`At index i, which exact value would you need to have seen earlier?`,`Store each value's index in a map as you go, and check for the complement target - nums[i] before storing.`],solution:{javascript:`function twoSum(nums, target) {
  const seen = new Map()
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i]
    if (seen.has(need)) return [seen.get(need), i]
    seen.set(nums[i], i)
  }
  return []
}
`,python:`def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i
    return []
`},explanation:`One pass with a map from value to index. For each number, check whether its complement was already seen; if so, the stored index is the smaller one. Checking before storing stops an element from pairing with itself.`,complexity:{time:`O(n)`,space:`O(n)`}},{id:`contains-duplicate`,title:`Contains Duplicate`,difficulty:`easy`,pattern:`Set membership`,topic:`swe-hash-maps`,tags:[`array`,`hash set`],prompt:"Given an integer array `nums`, return `true` if any value appears at least twice, and `false` if every value is distinct.",examples:[{input:`nums = [1, 2, 3, 1]`,output:`true`,explain:`1 appears twice.`},{input:`nums = [1, 2, 3, 4]`,output:`false`,explain:`All values are different.`}],constraints:[`0 <= nums.length <= 10^5`,`-10^9 <= nums[i] <= 10^9`],function:{javascript:`containsDuplicate`,python:`contains_duplicate`},params:[`nums`],starter:{javascript:`function containsDuplicate(nums) {
  // your code here
}
`,python:`def contains_duplicate(nums):
    # your code here
    pass
`},tests:[{args:[[1,2,3,1]],expected:!0},{args:[[1,2,3,4]],expected:!1},{args:[[]],expected:!1},{args:[[7]],expected:!1,hidden:!0},{args:[[1,1,1,3,3,4,3,2,4,2]],expected:!0,hidden:!0},{args:[[-1,0,1,-1]],expected:!0,hidden:!0},{args:[[1e9,-1e9]],expected:!1,hidden:!0}],compare:`exact`,hints:[`Checking every pair works but is O(n^2).`,`Keep a set of the values seen so far and check it before adding each new value.`],solution:{javascript:`function containsDuplicate(nums) {
  const seen = new Set()
  for (const x of nums) {
    if (seen.has(x)) return true
    seen.add(x)
  }
  return false
}
`,python:`def contains_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False
`},explanation:`A set answers "have I seen this?" in O(1) on average. Return true at the first repeat; if the loop finishes, every value was new. Sorting and comparing neighbors is an O(n log n) alternative that needs less extra memory.`,complexity:{time:`O(n)`,space:`O(n)`}},{id:`valid-anagram`,title:`Valid Anagram`,difficulty:`easy`,pattern:`Frequency counting`,topic:`swe-hash-maps`,tags:[`string`,`hash map`,`counting`],prompt:"Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`: it uses exactly the same letters, each the same number of times, possibly in a different order. Otherwise return `false`.",examples:[{input:`s = "anagram", t = "nagaram"`,output:`true`,explain:`Both have three a's and one each of g, m, n and r.`},{input:`s = "rat", t = "car"`,output:`false`,explain:`t has a c and no t.`}],constraints:[`0 <= s.length, t.length <= 5 * 10^4`,`s and t contain lowercase English letters`],function:{javascript:`isAnagram`,python:`is_anagram`},params:[`s`,`t`],starter:{javascript:`function isAnagram(s, t) {
  // your code here
}
`,python:`def is_anagram(s, t):
    # your code here
    pass
`},tests:[{args:[`anagram`,`nagaram`],expected:!0},{args:[`rat`,`car`],expected:!1},{args:[`a`,`ab`],expected:!1},{args:[``,``],expected:!0,hidden:!0},{args:[`aab`,`abb`],expected:!1,hidden:!0},{args:[`listen`,`silent`],expected:!0,hidden:!0},{args:[`ad`,`bc`],expected:!1,hidden:!0}],compare:`exact`,hints:[`Two strings of different lengths can never be anagrams.`,`Count each letter of s, then subtract the letters of t. Any count that goes negative means t has an extra letter.`],solution:{javascript:`function isAnagram(s, t) {
  if (s.length !== t.length) return false
  const counts = new Map()
  for (const ch of s) counts.set(ch, (counts.get(ch) ?? 0) + 1)
  for (const ch of t) {
    const c = counts.get(ch) ?? 0
    if (c === 0) return false
    counts.set(ch, c - 1)
  }
  return true
}
`,python:`def is_anagram(s, t):
    if len(s) != len(t):
        return False
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    for ch in t:
        if counts.get(ch, 0) == 0:
            return False
        counts[ch] -= 1
    return True
`},explanation:`With equal lengths, t is an anagram exactly when it never needs a letter that s has run out of. Count s up, then count t down and fail on the first shortage. Sorting both strings and comparing also works in O(n log n).`,complexity:{time:`O(n)`,space:`O(1), at most 26 keys`}},{id:`group-anagrams`,title:`Group Anagrams`,difficulty:`medium`,pattern:`Grouping by canonical key`,topic:`swe-hash-maps`,tags:[`string`,`hash map`,`sorting`],prompt:`Given a list of lowercase words, group together the words that are anagrams of each other. Return a list of groups. The groups, and the words inside each group, may be in any order.`,examples:[{input:`words = ["eat", "tea", "tan", "ate", "nat", "bat"]`,output:`[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]`,explain:`eat, tea and ate share the letters a, e, t.`},{input:`words = [""]`,output:`[[""]]`,explain:`One empty word forms one group.`}],constraints:[`0 <= words.length <= 10^4`,`0 <= words[i].length <= 100`,`Lowercase English letters`],function:{javascript:`groupAnagrams`,python:`group_anagrams`},params:[`words`],starter:{javascript:`function groupAnagrams(words) {
  // your code here
}
`,python:`def group_anagrams(words):
    # your code here
    pass
`},tests:[{args:[[`eat`,`tea`,`tan`,`ate`,`nat`,`bat`]],expected:[[`eat`,`tea`,`ate`],[`tan`,`nat`],[`bat`]]},{args:[[``]],expected:[[``]]},{args:[[`a`]],expected:[[`a`]]},{args:[[]],expected:[],hidden:!0},{args:[[`abc`,`bca`,`cab`,`xyz`,`zyx`,`q`]],expected:[[`abc`,`bca`,`cab`],[`xyz`,`zyx`],[`q`]],hidden:!0},{args:[[`ab`,`ba`,`ab`]],expected:[[`ab`,`ba`,`ab`]],hidden:!0},{args:[[`aab`,`abb`,`bab`,`aba`]],expected:[[`aab`,`aba`],[`abb`,`bab`]],hidden:!0}],compare:`unordered-deep`,hints:[`What could you compute from a word that is identical for all of its anagrams?`,`Sorting a word's letters gives such a key: "tea" and "eat" both become "aet".`,`Use a map from key to a list of words, then return the map's values. In JavaScript the key must be a string.`],solution:{javascript:`function groupAnagrams(words) {
  const groups = new Map()
  for (const w of words) {
    const key = [...w].sort().join('')
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(w)
  }
  return [...groups.values()]
}
`,python:`def group_anagrams(words):
    groups = {}
    for w in words:
        key = "".join(sorted(w))
        groups.setdefault(key, []).append(w)
    return list(groups.values())
`},explanation:`Anagrams have the same sorted letters, so that string is a canonical key. One pass appends each word to the list for its key. A tuple of 26 letter counts is an O(k) key if words are long.`,complexity:{time:`O(n k log k) for n words of length up to k`,space:`O(n k)`}},{id:`top-k-frequent`,title:`Top K Frequent Elements`,difficulty:`medium`,pattern:`Counting plus bucket sort`,topic:`swe-hash-maps`,tags:[`array`,`hash map`,`bucket sort`,`heap`],prompt:"Given an integer array `nums` and an integer `k`, return the `k` values that appear most often. The answer is guaranteed to be unique, and you may return the values in any order.\n\nAim for better than O(n log n).",examples:[{input:`nums = [1, 1, 1, 2, 2, 3], k = 2`,output:`[1, 2]`,explain:`1 appears three times and 2 twice.`},{input:`nums = [4, 4, -1, -1, -1, 7], k = 1`,output:`[-1]`,explain:`-1 is the most frequent value.`}],constraints:[`1 <= nums.length <= 10^5`,`1 <= k <= number of distinct values`,`The set of top k values is unique`],function:{javascript:`topKFrequent`,python:`top_k_frequent`},params:[`nums`,`k`],starter:{javascript:`function topKFrequent(nums, k) {
  // your code here
}
`,python:`def top_k_frequent(nums, k):
    # your code here
    pass
`},tests:[{args:[[1,1,1,2,2,3],2],expected:[1,2]},{args:[[4,4,-1,-1,-1,7],1],expected:[-1]},{args:[[1],1],expected:[1]},{args:[[5,3,5,3,5,3,9],2],expected:[5,3],hidden:!0},{args:[[1,2,3,4],4],expected:[1,2,3,4],hidden:!0},{args:[[7,7,8,8,8,9,9,9,9],2],expected:[9,8],hidden:!0},{args:[[2,2,2,2,2],1],expected:[2],hidden:!0}],compare:`unordered`,hints:[`Start by counting how often each value appears.`,`Sorting the distinct values by count works in O(n log n). A heap of size k gives O(n log k).`,`For O(n), make buckets indexed by frequency (no value appears more than n times) and collect values from the highest bucket down.`],solution:{javascript:`function topKFrequent(nums, k) {
  const counts = new Map()
  for (const x of nums) counts.set(x, (counts.get(x) ?? 0) + 1)
  const buckets = Array.from({ length: nums.length + 1 }, () => [])
  for (const [x, c] of counts) buckets[c].push(x)
  const result = []
  for (let f = buckets.length - 1; f > 0; f--) {
    for (const x of buckets[f]) {
      result.push(x)
      if (result.length === k) return result
    }
  }
  return result
}
`,python:`def top_k_frequent(nums, k):
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    buckets = [[] for _ in range(len(nums) + 1)]
    for x, c in counts.items():
        buckets[c].append(x)
    result = []
    for f in range(len(buckets) - 1, 0, -1):
        for x in buckets[f]:
            result.append(x)
            if len(result) == k:
                return result
    return result
`},explanation:`Count every value, then place each value in a bucket indexed by its count. Walking the buckets from the highest frequency down yields values in order of frequency, so the first k collected are the answer. Every step is linear.`,complexity:{time:`O(n)`,space:`O(n)`}},{id:`longest-consecutive`,title:`Longest Consecutive Sequence`,difficulty:`medium`,pattern:`Set membership with run starts`,topic:`swe-hash-maps`,tags:[`array`,`hash set`],prompt:`Given an unsorted integer array \`nums\`, return the length of the longest run of consecutive integers that all appear in it (in any positions). Duplicates count once.

Aim for O(n) time.`,examples:[{input:`nums = [100, 4, 200, 1, 3, 2]`,output:`4`,explain:`1, 2, 3 and 4 are all present.`},{input:`nums = [1, 2, 0, 1]`,output:`3`,explain:`0, 1, 2. The repeated 1 counts once.`}],constraints:[`0 <= nums.length <= 10^5`,`-10^9 <= nums[i] <= 10^9`],function:{javascript:`longestConsecutive`,python:`longest_consecutive`},params:[`nums`],starter:{javascript:`function longestConsecutive(nums) {
  // your code here
}
`,python:`def longest_consecutive(nums):
    # your code here
    pass
`},tests:[{args:[[100,4,200,1,3,2]],expected:4},{args:[[1,2,0,1]],expected:3},{args:[[]],expected:0},{args:[[5]],expected:1,hidden:!0},{args:[[0,3,7,2,5,8,4,6,0,1]],expected:9,hidden:!0},{args:[[-1,-2,-3,10,11]],expected:3,hidden:!0},{args:[[9,1,4,7,3,-1,0,5,8,-1,6]],expected:7,hidden:!0}],compare:`exact`,hints:[`Sorting gives O(n log n). To beat it, put every value in a set for O(1) membership checks.`,`A number x starts a run only if x - 1 is not in the set.`,`From each run start, walk x + 1, x + 2, ... while they are present. Each number is walked at most once overall.`],solution:{javascript:`function longestConsecutive(nums) {
  const present = new Set(nums)
  let best = 0
  for (const x of present) {
    if (!present.has(x - 1)) {
      let length = 1
      while (present.has(x + length)) length++
      best = Math.max(best, length)
    }
  }
  return best
}
`,python:`def longest_consecutive(nums):
    present = set(nums)
    best = 0
    for x in present:
        if x - 1 not in present:
            length = 1
            while x + length in present:
                length += 1
            best = max(best, length)
    return best
`},explanation:`Put everything in a set. Only numbers whose predecessor is missing start a run, and only those walk upward, so every number is visited by a walk at most once. That keeps the nested loop at O(n) in total.`,complexity:{time:`O(n)`,space:`O(n)`}}],he={set:S,title:C,challenges:w},ge=e({challenges:()=>D,default:()=>_e,set:()=>T,title:()=>E}),T=`heaps`,E=`Heaps and priority queues`,D=[{id:`kth-largest-element`,title:`Kth Largest Element`,difficulty:`medium`,pattern:`Top-k with a heap`,topic:`swe-heaps`,tags:[`heap`,`top-k`,`array`],prompt:"Given an integer array `nums` and an integer `k`, return the `k`th largest value in the array. This is the kth largest in sorted order, so duplicates count separately: in `[3, 3, 2]` the 2nd largest is 3.\n\nSorting works, but aim for O(n log k) with a heap that never holds more than `k` values. In Python, use the `heapq` module. In JavaScript, the starter code includes a small `MinHeap` class you can use (pass a comparator to change the order).",examples:[{input:`nums = [3, 2, 1, 5, 6, 4], k = 2`,output:`5`},{input:`nums = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4`,output:`4`,explain:`In descending order: 6, 5, 5, 4, ...`}],constraints:[`1 <= k <= nums.length <= 10^5`,`-10^4 <= nums[i] <= 10^4`],function:{javascript:`findKthLargest`,python:`find_kth_largest`},params:[`nums`,`k`],starter:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function findKthLargest(nums, k) {
  // your code here
}
`,python:`import heapq

def find_kth_largest(nums, k):
    # your code here
    pass
`},tests:[{args:[[3,2,1,5,6,4],2],expected:5},{args:[[3,2,3,1,2,4,5,5,6],4],expected:4},{args:[[1],1],expected:1},{args:[[2,1],2],expected:1,hidden:!0},{args:[[-1,-5,-3],1],expected:-1,hidden:!0},{args:[[7,7,7,7],3],expected:7,hidden:!0},{args:[[10,9,8,7,6,5,4,3,2,1],10],expected:1,hidden:!0},{args:[[5,-2,9,0,9,3],2],expected:9,hidden:!0}],compare:`exact`,hints:[`Sorting in descending order and taking index k - 1 works in O(n log n). Can you avoid sorting everything?`,`Keep a min-heap of the k largest values seen so far. What does its root represent?`,`Push each value; whenever the heap grows past k, pop the smallest. At the end the root is the answer.`],solution:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function findKthLargest(nums, k) {
  const heap = new MinHeap()
  for (const x of nums) {
    heap.push(x)
    if (heap.size > k) heap.pop()
  }
  return heap.peek()
}
`,python:`import heapq

def find_kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]
`},explanation:`Keep a min-heap holding the k largest values seen so far. Each new value is pushed, and if the heap grows past k the smallest is popped, so the heap always holds the current top k. Its root is the smallest of them, which is the kth largest overall.`,complexity:{time:`O(n log k)`,space:`O(k)`}},{id:`last-stone-weight`,title:`Last Stone Weight`,difficulty:`easy`,pattern:`Max-heap simulation`,topic:`swe-heaps`,tags:[`heap`,`simulation`],prompt:"You have a pile of stones with positive integer weights, given as `stones`. Each turn, take the two heaviest stones, with weights `x <= y`, and smash them together:\n\n- if `x == y`, both stones are destroyed;\n- otherwise the lighter stone is destroyed and the heavier one now weighs `y - x` and goes back on the pile.\n\nKeep going until at most one stone is left. Return the weight of the last stone, or `0` if no stones remain.\n\nIn Python, use the `heapq` module. In JavaScript, the starter code includes a small `MinHeap` class you can use (pass a comparator to change the order).",examples:[{input:`stones = [2, 7, 4, 1, 8, 1]`,output:`1`,explain:`8 and 7 leave 1, then 4 and 2 leave 2, then 2 and 1 leave 1, then 1 and 1 vanish, leaving 1.`},{input:`stones = [3, 3]`,output:`0`}],constraints:[`1 <= stones.length <= 30`,`1 <= stones[i] <= 1000`],function:{javascript:`lastStoneWeight`,python:`last_stone_weight`},params:[`stones`],starter:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function lastStoneWeight(stones) {
  // your code here
}
`,python:`import heapq

def last_stone_weight(stones):
    # your code here
    pass
`},tests:[{args:[[2,7,4,1,8,1]],expected:1},{args:[[1]],expected:1},{args:[[3,3]],expected:0},{args:[[10,4,2,10]],expected:2,hidden:!0},{args:[[9,3,2,10]],expected:0,hidden:!0},{args:[[5,1]],expected:4,hidden:!0},{args:[[1,1,1]],expected:1,hidden:!0}],compare:`exact`,hints:[`Every turn needs the two largest values of a changing collection. Which data structure gives you the largest repeatedly?`,"Use a max-heap. In Python, push negated weights into heapq; in JavaScript, use `new MinHeap((a, b) => b - a)`.",`Pop two, push back the difference if it is not zero, and stop when fewer than two stones remain.`],solution:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function lastStoneWeight(stones) {
  const heap = new MinHeap((a, b) => b - a)
  for (const s of stones) heap.push(s)
  while (heap.size > 1) {
    const y = heap.pop()
    const x = heap.pop()
    if (y !== x) heap.push(y - x)
  }
  return heap.size ? heap.pop() : 0
}
`,python:`import heapq

def last_stone_weight(stones):
    heap = [-s for s in stones]
    heapq.heapify(heap)
    while len(heap) > 1:
        y = -heapq.heappop(heap)
        x = -heapq.heappop(heap)
        if y != x:
            heapq.heappush(heap, -(y - x))
    return -heap[0] if heap else 0
`},explanation:`Simulate the game with a max-heap. Each turn pops the two heaviest stones in O(log n) and pushes back the difference when it is not zero. Every turn removes at least one stone, so there are at most n turns.`,complexity:{time:`O(n log n)`,space:`O(n)`}},{id:`k-closest-points`,title:`K Closest Points to the Origin`,difficulty:`medium`,pattern:`Top-k with a heap`,topic:`swe-heaps`,tags:[`heap`,`top-k`,`geometry`],prompt:"You are given a list of `points`, where each point is `[x, y]` on a plane, and an integer `k`. Return the `k` points closest to the origin `(0, 0)`, using ordinary straight-line distance.\n\nYou may return the points in any order. The tests guarantee the answer is unique: there is never a tie for the last place. Return each point as an `[x, y]` pair.\n\nIn Python, use the `heapq` module. In JavaScript, the starter code includes a small `MinHeap` class you can use (pass a comparator to change the order).",examples:[{input:`points = [[1, 3], [-2, 2]], k = 1`,output:`[[-2, 2]]`,explain:`Squared distances are 10 and 8, so [-2, 2] is closer.`},{input:`points = [[3, 3], [5, -1], [-2, 4]], k = 2`,output:`[[3, 3], [-2, 4]]`}],constraints:[`1 <= k <= points.length <= 10^4`,`-10^4 <= x, y <= 10^4`],function:{javascript:`kClosest`,python:`k_closest`},params:[`points`,`k`],starter:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function kClosest(points, k) {
  // your code here
}
`,python:`import heapq

def k_closest(points, k):
    # your code here
    pass
`},tests:[{args:[[[1,3],[-2,2]],1],expected:[[-2,2]]},{args:[[[3,3],[5,-1],[-2,4]],2],expected:[[3,3],[-2,4]]},{args:[[[0,1],[1,0]],2],expected:[[0,1],[1,0]]},{args:[[[1,1]],1],expected:[[1,1]],hidden:!0},{args:[[[2,2],[1,1],[3,3],[-1,0]],3],expected:[[-1,0],[1,1],[2,2]],hidden:!0},{args:[[[0,0],[5,5],[-6,0],[0,4]],2],expected:[[0,0],[0,4]],hidden:!0},{args:[[[-5,-5],[4,4],[1,-1],[10,0]],1],expected:[[1,-1]],hidden:!0}],compare:`unordered-deep`,hints:[`You only need to compare distances, so use x*x + y*y and skip the square root.`,`Keep a heap of at most k points where the farthest kept point is easy to remove: a max-heap by distance.`,`In Python, push (-distance, x, y) so the farthest point is at the root of heapq's min-heap; pop whenever the heap holds more than k.`],solution:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function kClosest(points, k) {
  const dist = (p) => p[0] * p[0] + p[1] * p[1]
  const heap = new MinHeap((a, b) => dist(b) - dist(a))
  for (const p of points) {
    heap.push(p)
    if (heap.size > k) heap.pop()
  }
  const out = []
  while (heap.size) out.push(heap.pop())
  return out
}
`,python:`import heapq

def k_closest(points, k):
    heap = []  # max-heap by distance, stored as (-distance, x, y)
    for x, y in points:
        heapq.heappush(heap, (-(x * x + y * y), x, y))
        if len(heap) > k:
            heapq.heappop(heap)
    return [[x, y] for _, x, y in heap]
`},explanation:`Keep a max-heap of at most k points keyed by squared distance. When it grows past k, pop the farthest point, so the heap always holds the k closest seen so far. Squared distance preserves the order, so no square roots are needed. Sorting all points by distance is a simpler O(n log n) alternative.`,complexity:{time:`O(n log k)`,space:`O(k)`}},{id:`merge-k-sorted-arrays`,title:`Merge K Sorted Arrays`,difficulty:`medium`,pattern:`K-way merge`,topic:`swe-heaps`,tags:[`heap`,`merge`,`array`],prompt:"You are given `arrays`, a list of integer arrays, each already sorted in non-decreasing order. Merge them into a single sorted array and return it.\n\nSome arrays may be empty, and `arrays` itself may be empty. Aim for O(N log k), where N is the total number of values and k is the number of arrays, rather than concatenating everything and sorting.\n\nIn Python, use the `heapq` module. In JavaScript, the starter code includes a small `MinHeap` class you can use (pass a comparator to change the order).",examples:[{input:`arrays = [[1, 4, 5], [1, 3, 4], [2, 6]]`,output:`[1, 1, 2, 3, 4, 4, 5, 6]`},{input:`arrays = []`,output:`[]`},{input:`arrays = [[]]`,output:`[]`}],constraints:[`0 <= k <= 10^4`,`0 <= length of each array <= 500`,`-10^4 <= value <= 10^4`],function:{javascript:`mergeKSortedArrays`,python:`merge_k_sorted_arrays`},params:[`arrays`],starter:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function mergeKSortedArrays(arrays) {
  // your code here
}
`,python:`import heapq

def merge_k_sorted_arrays(arrays):
    # your code here
    pass
`},tests:[{args:[[[1,4,5],[1,3,4],[2,6]]],expected:[1,1,2,3,4,4,5,6]},{args:[[]],expected:[]},{args:[[[]]],expected:[]},{args:[[[-3,0,7],[],[2,2,9],[-5]]],expected:[-5,-3,0,2,2,7,9],hidden:!0},{args:[[[1,2,3]]],expected:[1,2,3],hidden:!0},{args:[[[5],[4],[3],[2],[1]]],expected:[1,2,3,4,5],hidden:!0},{args:[[[1,1],[1],[1,1,1]]],expected:[1,1,1,1,1,1],hidden:!0},{args:[[[10,20,30],[15,25],[5,35,40,45]]],expected:[5,10,15,20,25,30,35,40,45],hidden:!0}],compare:`exact`,hints:[`The next value in the output is always the smallest among the current front values of the arrays.`,`Put the first value of every non-empty array in a min-heap, together with which array it came from and its position.`,`Pop the smallest entry, append its value, then push the next value from the same array if there is one.`],solution:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function mergeKSortedArrays(arrays) {
  const heap = new MinHeap((a, b) => a[0] - b[0])
  arrays.forEach((arr, i) => {
    if (arr.length) heap.push([arr[0], i, 0])
  })
  const out = []
  while (heap.size) {
    const [val, i, j] = heap.pop()
    out.push(val)
    if (j + 1 < arrays[i].length) heap.push([arrays[i][j + 1], i, j + 1])
  }
  return out
}
`,python:`import heapq

def merge_k_sorted_arrays(arrays):
    heap = [(arr[0], i, 0) for i, arr in enumerate(arrays) if arr]
    heapq.heapify(heap)
    out = []
    while heap:
        val, i, j = heapq.heappop(heap)
        out.append(val)
        if j + 1 < len(arrays[i]):
            heapq.heappush(heap, (arrays[i][j + 1], i, j + 1))
    return out
`},explanation:`Keep one entry per array in a min-heap: the array's current front value plus its array index and position. Popping gives the smallest remaining value overall; pushing the next value from the same array keeps the heap at no more than k entries. Each of the N values is pushed and popped once at O(log k) each.`,complexity:{time:`O(N log k)`,space:`O(k) besides the output`}},{id:`task-scheduler`,title:`Task Scheduler`,difficulty:`medium`,pattern:`Greedy: most remaining first, with a max-heap`,topic:`swe-heaps`,tags:[`heap`,`greedy`,`counting`],prompt:"A processor must run a list of `tasks`, each named by a capital letter and each taking one unit of time. After running a task, the processor must wait at least `n` units before it runs a task with the same letter again; in between it can run other tasks or sit idle. The tasks can run in any order.\n\nReturn the fewest units of time needed to finish all of them.",examples:[{input:`tasks = ["A", "A", "B"], n = 2`,output:`4`,explain:`A, B, idle, A: the second A must wait two units after the first.`},{input:`tasks = ["A", "A", "A", "B", "B", "C"], n = 1`,output:`6`,explain:`A, B, A, B, A, C needs no idle time.`}],constraints:[`1 <= tasks.length <= 10^4`,`Each task is a capital letter A to Z`,`0 <= n <= 100`],function:{javascript:`leastInterval`,python:`least_interval`},params:[`tasks`,`n`],starter:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function leastInterval(tasks, n) {
  // your code here
}
`,python:`import heapq
from collections import Counter

def least_interval(tasks, n):
    # your code here
    pass
`},tests:[{args:[[`A`,`A`,`B`],2],expected:4},{args:[[`A`,`A`,`A`,`B`,`B`,`C`],1],expected:6},{args:[[`A`,`A`,`A`,`B`,`B`,`B`],0],expected:6},{args:[[`Z`],5],expected:1,hidden:!0},{args:[[`A`,`A`,`A`,`A`],3],expected:13,hidden:!0},{args:[[`A`,`B`,`C`,`D`,`E`,`A`],2],expected:6,hidden:!0},{args:[[`A`,`A`,`A`,`B`,`B`,`B`,`C`,`C`,`D`],2],expected:9,hidden:!0},{args:[[`A`,`A`,`B`,`B`,`C`,`C`],3],expected:7,hidden:!0},{args:[[`X`,`X`,`X`,`Y`,`Y`,`Y`,`Z`,`Z`,`Z`,`W`],2],expected:10,hidden:!0}],compare:`exact`,hints:[`Order only matters through the counts. At each step, running the task with the most copies left keeps the remaining work as balanced as possible.`,`Work in cycles of n + 1 slots: pop up to n + 1 different tasks from a max-heap of counts, run each once, then push back the ones that still have copies.`,`A full cycle costs n + 1 units (idle slots included), except the very last cycle, which costs only the number of tasks it actually ran.`],solution:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function leastInterval(tasks, n) {
  const counts = new Map()
  for (const t of tasks) counts.set(t, (counts.get(t) ?? 0) + 1)
  const heap = new MinHeap((a, b) => b - a) // max-heap of remaining counts
  for (const c of counts.values()) heap.push(c)
  let time = 0
  while (heap.size > 0) {
    const ran = []
    for (let i = 0; i < n + 1 && heap.size > 0; i++) ran.push(heap.pop() - 1) // one cycle
    for (const left of ran) if (left > 0) heap.push(left)
    time += heap.size > 0 ? n + 1 : ran.length // the last cycle needs no idle tail
  }
  return time
}
`,python:`import heapq
from collections import Counter


def least_interval(tasks, n):
    heap = [-count for count in Counter(tasks).values()]   # max-heap via negated counts
    heapq.heapify(heap)
    time = 0
    while heap:
        ran = []
        for _ in range(n + 1):          # one cycle: up to n + 1 different tasks
            if heap:
                ran.append(heapq.heappop(heap) + 1)    # run it once (counts are negative)
        for left in ran:
            if left < 0:
                heapq.heappush(heap, left)
        time += n + 1 if heap else len(ran)            # the last cycle needs no idle tail
    return time
`},explanation:`Within any window of n + 1 slots a letter can run at most once, so the schedule is naturally a series of n + 1 slot cycles. Filling each cycle with the tasks that have the most copies left never makes things worse, and the heap finds them in O(log 26). Only the final cycle can stop early. The same reasoning gives a closed form: with top = the largest count and ties = how many letters share it, the answer is max(len(tasks), (top - 1) * (n + 1) + ties).`,complexity:{time:`O(T) for T tasks (at most 26 letters in the heap)`,space:`O(1): at most 26 counts`}},{id:`find-median-stream`,title:`Median of a Number Stream`,difficulty:`hard`,pattern:`Two heaps`,topic:`swe-heaps`,tags:[`heap`,`design`,`data stream`],prompt:'Numbers arrive one at a time, and at any moment you must be able to report the median of everything seen so far. Replay `ops`:\n\n- `["add", x]` adds the integer `x`.\n- `["median"]` reports the current median: the middle value when the count is odd, or the average of the two middle values when it is even.\n\nReturn the medians in order. `median` is only called after at least one `add`. Aim for O(log n) per `add` and O(1) per `median`.',examples:[{input:`ops = [["add", 4], ["median"], ["add", 10], ["median"], ["add", 1], ["median"]]`,output:`[4, 7, 4]`,explain:`Seen so far: [4], then [4, 10] with median (4 + 10) / 2, then [1, 4, 10].`},{input:`ops = [["add", -1], ["add", -2], ["median"], ["add", -3], ["median"]]`,output:`[-1.5, -2]`}],constraints:[`1 <= ops.length <= 5 * 10^4`,`-10^5 <= x <= 10^5`],function:{javascript:`medianOps`,python:`median_ops`},params:[`ops`],starter:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function medianOps(ops) {
  const out = []
  for (const op of ops) {
    // op is ["add", x] or ["median"]
  }
  return out
}
`,python:`import heapq

def median_ops(ops):
    out = []
    for op in ops:
        # op is ["add", x] or ["median"]
        pass
    return out
`},tests:[{args:[[[`add`,4],[`median`],[`add`,10],[`median`],[`add`,1],[`median`]]],expected:[4,7,4]},{args:[[[`add`,-1],[`add`,-2],[`median`],[`add`,-3],[`median`]]],expected:[-1.5,-2]},{args:[[[`add`,7],[`median`],[`median`]]],expected:[7,7],hidden:!0},{args:[[[`add`,5],[`add`,5],[`add`,5],[`median`],[`add`,1],[`median`]]],expected:[5,5],hidden:!0},{args:[[[`add`,1],[`add`,2],[`add`,3],[`add`,4],[`median`],[`add`,100],[`median`],[`add`,-100],[`median`]]],expected:[2.5,3,2.5],hidden:!0},{args:[[[`add`,11],[`median`],[`add`,-28],[`add`,20],[`median`],[`add`,-38],[`add`,2],[`add`,3],[`median`],[`median`],[`median`],[`median`],[`median`],[`add`,-12],[`add`,42],[`median`],[`add`,11],[`add`,-45],[`median`],[`median`],[`add`,-39],[`median`],[`median`],[`add`,43],[`median`],[`add`,19],[`add`,-16],[`median`],[`median`],[`median`],[`median`],[`median`],[`add`,-15],[`median`],[`add`,-12],[`median`],[`median`],[`add`,35],[`add`,-18],[`add`,6],[`add`,-32],[`median`]]],expected:[11,11,2.5,2.5,2.5,2.5,2.5,2.5,2.5,2.5,2,2,2.5,2.5,2.5,2.5,2.5,2.5,2,-5,-5,-5],hidden:!0},{args:[[[`add`,11],[`add`,33],[`median`],[`add`,38],[`add`,18],[`median`],[`median`],[`median`],[`median`],[`add`,50],[`median`],[`add`,-5],[`add`,50],[`add`,27],[`median`],[`median`],[`add`,42],[`median`],[`median`],[`add`,9],[`add`,2],[`add`,27],[`add`,-39],[`median`],[`add`,45],[`add`,-40],[`median`],[`add`,5],[`median`],[`median`],[`add`,-11],[`add`,40],[`add`,20],[`median`],[`add`,-14],[`add`,-31],[`median`],[`add`,-35],[`median`],[`add`,-46],[`add`,-8],[`add`,37],[`median`],[`median`],[`add`,19],[`median`],[`median`],[`add`,49],[`add`,-48],[`add`,24],[`add`,4],[`add`,-34],[`median`],[`add`,-6],[`add`,-19],[`median`],[`median`],[`add`,-32],[`median`],[`median`],[`add`,-25],[`median`]]],expected:[22,25.5,25.5,25.5,25.5,33,30,30,33,33,27,27,22.5,22.5,20,18,14.5,11,11,14.5,14.5,11,9,9,7,7,5],hidden:!0}],compare:`float`,hints:[`Keeping a sorted list makes the median easy to read but costs O(n) per insert. You only ever need the middle, so split the numbers into a lower half and an upper half.`,`Store the lower half in a max-heap and the upper half in a min-heap. Keep the lower half the same size as the upper half or exactly one larger.`,`To add x: push it onto the lower heap, move the lower heap's largest value to the upper heap, and if the upper heap is now bigger, move its smallest value back. The median is the top of the lower heap, or the average of both tops when the sizes are equal.`],solution:{javascript:`// JavaScript has no built-in heap, so here is a small one you can use.
// new MinHeap() is a min-heap of numbers; new MinHeap((a, b) => b - a) is a max-heap.
// For arrays, compare a field: new MinHeap((a, b) => a[0] - b[0]).
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.items = []; this.compare = compare }
  get size() { return this.items.length }
  peek() { return this.items[0] }
  push(value) {
    const a = this.items
    a.push(value)
    let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(a[i], a[p]) >= 0) break
      ;[a[i], a[p]] = [a[p], a[i]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length > 0) {
      a[0] = last
      let i = 0
      while (true) {
        const l = 2 * i + 1
        const r = l + 1
        let best = i
        if (l < a.length && this.compare(a[l], a[best]) < 0) best = l
        if (r < a.length && this.compare(a[r], a[best]) < 0) best = r
        if (best === i) break
        ;[a[i], a[best]] = [a[best], a[i]]
        i = best
      }
    }
    return top
  }
}

function medianOps(ops) {
  const low = new MinHeap((a, b) => b - a) // max-heap: the smaller half
  const high = new MinHeap() // min-heap: the larger half
  const out = []
  for (const op of ops) {
    if (op[0] === 'add') {
      low.push(op[1])
      high.push(low.pop()) // the largest of the small half moves up
      if (high.size > low.size) low.push(high.pop()) // keep low equal or one bigger
    } else {
      out.push(low.size > high.size ? low.peek() : (low.peek() + high.peek()) / 2)
    }
  }
  return out
}
`,python:`import heapq


def median_ops(ops):
    low = []                            # max-heap (negated values): the smaller half
    high = []                           # min-heap: the larger half
    out = []
    for op in ops:
        if op[0] == "add":
            heapq.heappush(low, -op[1])
            heapq.heappush(high, -heapq.heappop(low))   # the largest of the small half moves up
            if len(high) > len(low):                    # keep low equal or one bigger
                heapq.heappush(low, -heapq.heappop(high))
        else:
            if len(low) > len(high):
                out.append(-low[0])
            else:
                out.append((-low[0] + high[0]) / 2)
    return out
`},explanation:`The two heaps hold the lower and upper halves of the numbers, and their tops are exactly the one or two middle values. Routing every new number through the lower heap into the upper heap guarantees every value in low is at most every value in high, and one rebalancing move keeps the sizes within one. Each add costs a few O(log n) heap operations and each median reads the tops in O(1). Python's heapq is a min-heap only, so the lower half stores negated values.`,complexity:{time:`O(log n) per add, O(1) per median`,space:`O(n)`}}],_e={set:T,title:E,challenges:D},ve=e({challenges:()=>ye,default:()=>be,set:()=>O,title:()=>k}),O=`linked-lists`,k=`Linked lists`,ye=[{id:`reverse-linked-list`,title:`Reverse a Linked List`,difficulty:`easy`,pattern:`Pointer rewiring`,topic:`swe-linked-lists`,tags:[`linked list`,`pointers`],prompt:"You are given the `head` of a singly linked list. Reverse the list in place, so the last node comes first and every `next` pointer points the other way, and return the new head.\n\nThe tests write lists as arrays such as `[1, 2, 3]`. Your function receives a real `ListNode` chain (each node has `val` and `next`; an empty list is `None` in Python and `null` in JavaScript). Return the head node of the reversed list; it is converted back to an array for checking.\n\nTry to use only O(1) extra space.",examples:[{input:`head = [1, 2, 3, 4, 5]`,output:`[5, 4, 3, 2, 1]`},{input:`head = [1, 2]`,output:`[2, 1]`},{input:`head = []`,output:`[]`,explain:`An empty list stays empty.`}],constraints:[`0 <= number of nodes <= 5000`,`-5000 <= node value <= 5000`],function:{javascript:`reverseList`,python:`reverse_list`},params:[`head`],argTypes:[`list`],returnType:`list`,starter:{javascript:`function reverseList(head) {
  // head is a ListNode (val, next) or null
}
`,python:`def reverse_list(head):
    # head is a ListNode (val, next) or None
    pass
`},tests:[{args:[[1,2,3,4,5]],expected:[5,4,3,2,1]},{args:[[1,2]],expected:[2,1]},{args:[[]],expected:[]},{args:[[7]],expected:[7],hidden:!0},{args:[[3,3,1]],expected:[1,3,3],hidden:!0},{args:[[-1,0,1,-1]],expected:[-1,1,0,-1],hidden:!0},{args:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]],expected:[20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1],hidden:!0}],compare:`exact`,hints:[`You need three references: the part already reversed, the current node, and the node after it.`,"In each step save `curr.next`, point `curr.next` at `prev`, then move `prev` and `curr` one node forward.","When `curr` runs off the end, `prev` is the new head. A recursive solution works too, but on 5000 nodes it is deeper than Python allows by default."],solution:{javascript:`function reverseList(head) {
  let prev = null
  let curr = head
  while (curr) {
    const nxt = curr.next
    curr.next = prev
    prev = curr
    curr = nxt
  }
  return prev
}
`,python:`def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev
`},explanation:`Walk the list once with prev (the reversed part, starting empty) and curr. For each node, save its next pointer, point it back at prev, then advance both pointers. When curr becomes empty, prev is the old tail and the new head.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`merge-two-sorted-lists`,title:`Merge Two Sorted Lists`,difficulty:`easy`,pattern:`Dummy head`,topic:`swe-linked-lists`,tags:[`linked list`,`dummy head`,`merge`],prompt:"You are given the heads of two singly linked lists, `list1` and `list2`, each already sorted in non-decreasing order. Combine them into one sorted list by relinking their existing nodes, and return the head of the result.\n\nThe tests write lists as arrays such as `[1, 2, 3]`. Your function receives a real `ListNode` chain (each node has `val` and `next`; an empty list is `None` in Python and `null` in JavaScript).\n\nEither list, or both, may be empty.",examples:[{input:`list1 = [1, 2, 4], list2 = [1, 3, 4]`,output:`[1, 1, 2, 3, 4, 4]`},{input:`list1 = [], list2 = [0]`,output:`[0]`}],constraints:[`0 <= length of each list <= 50`,`-100 <= node value <= 100`,`Both lists are sorted in non-decreasing order`],function:{javascript:`mergeTwoLists`,python:`merge_two_lists`},params:[`list1`,`list2`],argTypes:[`list`,`list`],returnType:`list`,starter:{javascript:`function mergeTwoLists(list1, list2) {
  // list1 and list2 are ListNode chains or null
}
`,python:`def merge_two_lists(list1, list2):
    # list1 and list2 are ListNode chains or None
    pass
`},tests:[{args:[[1,2,4],[1,3,4]],expected:[1,1,2,3,4,4]},{args:[[],[]],expected:[]},{args:[[],[0]],expected:[0]},{args:[[5],[1,2,3]],expected:[1,2,3,5],hidden:!0},{args:[[-3,0,7],[-2,7,9,10]],expected:[-3,-2,0,7,7,9,10],hidden:!0},{args:[[1,1,1],[1,1]],expected:[1,1,1,1,1],hidden:!0},{args:[[2,4,6,8],[]],expected:[2,4,6,8],hidden:!0}],compare:`exact`,hints:[`Compare the front node of each list; the smaller one comes next in the result.`,"Create a dummy node and keep a `tail` pointer to the end of the result, so the first attach is no different from the others.","When one list runs out, attach the rest of the other in a single step and return `dummy.next`."],solution:{javascript:`function mergeTwoLists(list1, list2) {
  const dummy = new ListNode(0)
  let tail = dummy
  let a = list1
  let b = list2
  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a
      a = a.next
    } else {
      tail.next = b
      b = b.next
    }
    tail = tail.next
  }
  tail.next = a || b
  return dummy.next
}
`,python:`def merge_two_lists(list1, list2):
    dummy = ListNode(0)
    tail = dummy
    a, b = list1, list2
    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next
`},explanation:`A dummy head and a tail pointer build the result. Repeatedly attach the smaller of the two front nodes and advance in that list. When one list is empty, attach the remainder of the other, which is already sorted. No new nodes are created.`,complexity:{time:`O(n + m)`,space:`O(1)`}},{id:`middle-of-linked-list`,title:`Middle of the Linked List`,difficulty:`easy`,pattern:`Fast and slow pointers`,topic:`swe-linked-lists`,tags:[`linked list`,`fast and slow pointers`],prompt:"Given the `head` of a non-empty singly linked list, return its middle node. When the list has an even number of nodes there are two middle nodes; return the second one.\n\nThe tests write lists as arrays such as `[1, 2, 3]`. Your function receives a real `ListNode` chain (each node has `val` and `next`; an empty list is `None` in Python and `null` in JavaScript). You return a node, and the checker turns it back into an array, so the expected output is the middle node followed by every node after it.\n\nCan you do it in one pass, without counting the nodes first?",examples:[{input:`head = [1, 2, 3, 4, 5]`,output:`[3, 4, 5]`,explain:`The middle node holds 3.`},{input:`head = [1, 2, 3, 4, 5, 6]`,output:`[4, 5, 6]`,explain:`The middles are 3 and 4; return the second.`}],constraints:[`1 <= number of nodes <= 100`,`1 <= node value <= 100`],function:{javascript:`middleNode`,python:`middle_node`},params:[`head`],argTypes:[`list`],returnType:`list`,starter:{javascript:`function middleNode(head) {
  // head is a non-empty ListNode chain
}
`,python:`def middle_node(head):
    # head is a non-empty ListNode chain
    pass
`},tests:[{args:[[1,2,3,4,5]],expected:[3,4,5]},{args:[[1,2,3,4,5,6]],expected:[4,5,6]},{args:[[1]],expected:[1]},{args:[[1,2]],expected:[2],hidden:!0},{args:[[10,20,30]],expected:[20,30],hidden:!0},{args:[[5,4,3,2,1,7,9,8]],expected:[1,7,9,8],hidden:!0}],compare:`exact`,hints:[`Two pointers start at the head. How far should each move per step so one is halfway when the other finishes?`,"Move `slow` one node and `fast` two nodes per iteration, while `fast` and `fast.next` both exist.","When the loop stops, `slow` is the middle node, and with an even length it is already the second middle."],solution:{javascript:`function middleNode(head) {
  let slow = head
  let fast = head
  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
  }
  return slow
}
`,python:`def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow
`},explanation:`Fast and slow pointers: fast moves two nodes per step and slow moves one, so when fast reaches the end, slow has covered half the list. The loop condition fast and fast.next makes even lengths land on the second middle node.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`remove-nth-from-end`,title:`Remove the Nth Node from the End`,difficulty:`medium`,pattern:`Two pointers with a fixed gap`,topic:`swe-linked-lists`,tags:[`linked list`,`two pointers`,`dummy head`],prompt:"Given the `head` of a singly linked list and an integer `n`, remove the `n`th node counting from the end (n = 1 is the last node) and return the head of the resulting list.\n\nThe tests write lists as arrays such as `[1, 2, 3]`. Your function receives a real `ListNode` chain (each node has `val` and `next`; an empty list is `None` in Python and `null` in JavaScript).\n\n`n` is always valid: it is at least 1 and at most the number of nodes. Removing the only node leaves an empty list. Can you do it in a single pass?",examples:[{input:`head = [1, 2, 3, 4, 5], n = 2`,output:`[1, 2, 3, 5]`,explain:`The 2nd node from the end holds 4.`},{input:`head = [1], n = 1`,output:`[]`}],constraints:[`1 <= number of nodes <= 30`,`1 <= n <= number of nodes`,`0 <= node value <= 100`],function:{javascript:`removeNthFromEnd`,python:`remove_nth_from_end`},params:[`head`,`n`],argTypes:[`list`,null],returnType:`list`,starter:{javascript:`function removeNthFromEnd(head, n) {
  // head is a ListNode chain, n is a number
}
`,python:`def remove_nth_from_end(head, n):
    # head is a ListNode chain, n is an int
    pass
`},tests:[{args:[[1,2,3,4,5],2],expected:[1,2,3,5]},{args:[[1],1],expected:[]},{args:[[1,2],1],expected:[1]},{args:[[1,2],2],expected:[2],hidden:!0},{args:[[1,2,3],3],expected:[2,3],hidden:!0},{args:[[9,8,7,6],1],expected:[9,8,7],hidden:!0},{args:[[4,5,6,7,8],4],expected:[4,6,7,8],hidden:!0}],compare:`exact`,hints:[`To delete a node you need the node just before it. What if the node to delete is the head?`,"Start two pointers at a dummy node placed before the head, then move the front pointer `n` steps ahead.","Move both pointers together until the front one is on the last node. The back pointer is now just before the target: skip it with `slow.next = slow.next.next` and return `dummy.next`."],solution:{javascript:`function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head)
  let slow = dummy
  let fast = dummy
  for (let i = 0; i < n; i++) fast = fast.next
  while (fast.next) {
    slow = slow.next
    fast = fast.next
  }
  slow.next = slow.next.next
  return dummy.next
}
`,python:`def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    slow = fast = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next
`},explanation:`Keep two pointers exactly n nodes apart, both starting at a dummy node before the head. When the front pointer reaches the last node, the back pointer is just before the node to remove, so one pointer change deletes it. The dummy makes removing the head (n equal to the length) work without a special case.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`palindrome-linked-list`,title:`Palindrome Linked List`,difficulty:`medium`,pattern:`Find middle, reverse, compare`,topic:`swe-linked-lists`,tags:[`linked list`,`fast and slow pointers`,`reversal`],prompt:"Given the `head` of a singly linked list of integers, return `true` (`True` in Python) if its values read the same forward and backward, and `false` otherwise.\n\nThe tests write lists as arrays such as `[1, 2, 3]`. Your function receives a real `ListNode` chain (each node has `val` and `next`; an empty list is `None` in Python and `null` in JavaScript). An empty list and a one-node list both count as palindromes.\n\nSolving it by copying the values into an array is fine. For the full interview answer, use O(n) time and only O(1) extra space.",examples:[{input:`head = [1, 2, 2, 1]`,output:`true`},{input:`head = [1, 2]`,output:`false`},{input:`head = [1, 2, 3, 2, 1]`,output:`true`}],constraints:[`0 <= number of nodes <= 10^5`,`0 <= node value <= 9`],function:{javascript:`isPalindrome`,python:`is_palindrome`},params:[`head`],argTypes:[`list`],starter:{javascript:`function isPalindrome(head) {
  // head is a ListNode chain or null; return true or false
}
`,python:`def is_palindrome(head):
    # head is a ListNode chain or None; return True or False
    pass
`},tests:[{args:[[1,2,2,1]],expected:!0},{args:[[1,2]],expected:!1},{args:[[1,2,3,2,1]],expected:!0},{args:[[7]],expected:!0,hidden:!0},{args:[[]],expected:!0,hidden:!0},{args:[[1,1,2,1]],expected:!1,hidden:!0},{args:[[3,4,4,3,3]],expected:!1,hidden:!0},{args:[[5,5]],expected:!0,hidden:!0},{args:[[1,0,0]],expected:!1,hidden:!0}],compare:`exact`,hints:[`The easy version: walk the list, collect the values in an array, and compare the array with its reverse. That is O(n) space.`,`For O(1) space, find the middle with fast and slow pointers and reverse the second half in place.`,`Walk the first half and the reversed second half together, comparing values, until the reversed half runs out.`],solution:{javascript:`function isPalindrome(head) {
  let slow = head
  let fast = head
  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
  }
  let prev = null
  let curr = slow
  while (curr) {
    const nxt = curr.next
    curr.next = prev
    prev = curr
    curr = nxt
  }
  let left = head
  let right = prev
  while (right) {
    if (left.val !== right.val) return false
    left = left.next
    right = right.next
  }
  return true
}
`,python:`def is_palindrome(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    prev, curr = None, slow
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    left, right = head, prev
    while right:
        if left.val != right.val:
            return False
        left, right = left.next, right.next
    return True
`},explanation:`Find the middle with fast and slow pointers, reverse the list from the middle onward, then compare the first half with the reversed second half node by node. For odd lengths the middle node is compared with itself. In production code you would reverse the second half again afterward to restore the input.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`reorder-list`,title:`Reorder a Linked List`,difficulty:`medium`,pattern:`Find the middle, reverse, weave`,topic:`swe-linked-lists`,tags:[`linked list`,`two pointers`],prompt:"Given the head of a singly linked list `L0 -> L1 -> ... -> Ln`, rearrange it into `L0 -> Ln -> L1 -> Ln-1 -> L2 -> Ln-2 -> ...`: the first node, then the last, then the second, then the second to last, and so on.\n\nRewire the existing nodes. Do not change any `val` and do not create new nodes. Return the head.",examples:[{input:`head = [1, 2, 3, 4]`,output:`[1, 4, 2, 3]`},{input:`head = [1, 2, 3, 4, 5]`,output:`[1, 5, 2, 4, 3]`,explain:`With an odd length, the middle node ends up last.`}],constraints:[`0 <= number of nodes <= 5 * 10^4`,`1 <= node value <= 1000`],function:{javascript:`reorderList`,python:`reorder_list`},params:[`head`],argTypes:[`list`],returnType:`list`,starter:{javascript:`function reorderList(head) {
  // head is a ListNode (val, next) or null; return the head
}
`,python:`def reorder_list(head):
    # head is a ListNode (val, next) or None; return the head
    pass
`},tests:[{args:[[1,2,3,4]],expected:[1,4,2,3]},{args:[[1,2,3,4,5]],expected:[1,5,2,4,3]},{args:[[]],expected:[],hidden:!0},{args:[[7]],expected:[7],hidden:!0},{args:[[1,2]],expected:[1,2],hidden:!0},{args:[[1,2,3]],expected:[1,3,2],hidden:!0},{args:[[10,20,30,40,50,60,70,80]],expected:[10,80,20,70,30,60,40,50],hidden:!0},{args:[[1,1,2,2]],expected:[1,2,1,2],hidden:!0}],compare:`exact`,hints:[`The new order alternates between the front half read forward and the back half read backward.`,`Find the middle with slow and fast pointers, cut the list there, and reverse the second half in place.`,`Then weave: take one node from the first half, one from the reversed second half, and repeat until the second half runs out.`],solution:{javascript:`function reorderList(head) {
  if (!head || !head.next) return head
  let slow = head
  let fast = head
  while (fast.next && fast.next.next) { // slow stops at the end of the first half
    slow = slow.next
    fast = fast.next.next
  }
  let second = slow.next
  slow.next = null // cut the list in two
  let prev = null
  while (second) { // reverse the second half
    const next = second.next
    second.next = prev
    prev = second
    second = next
  }
  let first = head
  second = prev
  while (second) { // weave one node from each half
    const firstNext = first.next
    const secondNext = second.next
    first.next = second
    second.next = firstNext
    first = firstNext
    second = secondNext
  }
  return head
}
`,python:`def reorder_list(head):
    if head is None or head.next is None:
        return head
    slow = fast = head
    while fast.next and fast.next.next:     # slow stops at the end of the first half
        slow = slow.next
        fast = fast.next.next
    second = slow.next
    slow.next = None                        # cut the list in two
    prev = None
    while second:                           # reverse the second half
        nxt = second.next
        second.next = prev
        prev = second
        second = nxt
    first, second = head, prev
    while second:                           # weave one node from each half
        first_next, second_next = first.next, second.next
        first.next = second
        second.next = first_next
        first, second = first_next, second_next
    return head
`},explanation:`The task combines three standard linked list moves. Slow and fast pointers find the middle in one pass, an in-place reversal turns the back half around, and a merge alternates nodes from the two halves. The first half keeps the extra node when the length is odd, which is why the middle node ends up last. Copying the values into an array would be simpler but uses O(n) space and breaks the rule against changing values.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`lru-cache`,title:`LRU Cache (Operations List)`,difficulty:`medium`,pattern:`Hash map plus doubly linked list`,topic:`swe-advanced-structures`,tags:[`design`,`hash map`,`linked list`],prompt:'A **least recently used (LRU) cache** holds at most `capacity` key-value pairs. When it is full and a new key arrives, it throws out the key that has gone the longest without being used. Replay `ops` on an empty cache with the given `capacity`:\n\n- `["put", key, value]` stores `value` under `key`. If `key` is already present, its value is replaced. Either way, `key` becomes the most recently used. If `key` is new and the cache is already full, remove the least recently used key first.\n- `["get", key]` returns the value stored under `key`, or `-1` if the key is not in the cache. A successful `get` also makes `key` the most recently used.\n\nReturn the results of the `get` operations in order. Both operations must take O(1) average time.',examples:[{input:`capacity = 2, ops = [["put", 1, 10], ["put", 2, 20], ["get", 1], ["put", 3, 30], ["get", 2], ["get", 3], ["put", 4, 40], ["get", 1], ["get", 3], ["get", 4]]`,output:`[10, -1, 30, -1, 30, 40]`,explain:`get 1 makes key 2 the oldest, so put 3 evicts 2. Then get 3 leaves key 1 as the oldest, so put 4 evicts 1.`},{input:`capacity = 1, ops = [["put", 5, 1], ["put", 6, 2], ["get", 5], ["get", 6]]`,output:`[-1, 2]`}],constraints:[`1 <= capacity <= 3000`,`0 <= ops.length <= 2 * 10^5`,`0 <= key, value <= 10^4`],function:{javascript:`lruCacheOps`,python:`lru_cache_ops`},params:[`capacity`,`ops`],starter:{javascript:`function lruCacheOps(capacity, ops) {
  const out = []
  for (const op of ops) {
    // op is ["put", key, value] or ["get", key]
  }
  return out
}
`,python:`def lru_cache_ops(capacity, ops):
    out = []
    for op in ops:
        # op is ["put", key, value] or ["get", key]
        pass
    return out
`},tests:[{args:[2,[[`put`,1,10],[`put`,2,20],[`get`,1],[`put`,3,30],[`get`,2],[`get`,3],[`put`,4,40],[`get`,1],[`get`,3],[`get`,4]]],expected:[10,-1,30,-1,30,40]},{args:[1,[[`put`,5,1],[`put`,6,2],[`get`,5],[`get`,6]]],expected:[-1,2]},{args:[2,[[`put`,1,1],[`put`,2,2],[`put`,1,100],[`put`,3,3],[`get`,2],[`get`,1],[`get`,3]]],expected:[-1,100,3],hidden:!0},{args:[3,[[`get`,1]]],expected:[-1],hidden:!0},{args:[2,[[`put`,1,1],[`put`,2,2],[`get`,1],[`put`,3,3],[`get`,2],[`get`,1]]],expected:[1,-1,1],hidden:!0},{args:[2,[[`put`,7,70],[`put`,8,80]]],expected:[],hidden:!0},{args:[1,[[`put`,1,1],[`get`,1],[`put`,1,2],[`get`,1],[`put`,2,3],[`get`,1],[`get`,2]]],expected:[1,2,-1,3],hidden:!0},{args:[3,[[`put`,1,62],[`put`,2,97],[`get`,5],[`put`,6,76],[`put`,3,80],[`put`,6,22],[`put`,6,31],[`get`,1],[`get`,1],[`put`,1,78],[`put`,5,84],[`put`,4,92],[`get`,6],[`get`,3],[`get`,1],[`get`,1],[`put`,2,25],[`put`,5,8],[`put`,2,66],[`get`,6],[`put`,5,3],[`get`,4],[`get`,1],[`put`,2,82],[`get`,3],[`put`,2,83],[`get`,2],[`put`,4,63],[`put`,3,22],[`get`,3],[`get`,4],[`put`,1,89],[`get`,2],[`put`,4,58],[`put`,1,85],[`put`,2,42],[`get`,4],[`put`,4,15],[`get`,6],[`get`,3],[`put`,3,45],[`put`,1,56],[`put`,2,72],[`get`,3],[`put`,5,46],[`put`,1,91],[`get`,2],[`get`,2],[`get`,4],[`get`,4]]],expected:[-1,-1,-1,-1,-1,78,78,-1,-1,78,-1,83,22,63,-1,58,-1,-1,45,-1,-1,-1,-1],hidden:!0},{args:[2,[[`get`,2],[`put`,1,3],[`put`,4,94],[`get`,4],[`put`,1,13],[`get`,1],[`get`,2],[`put`,2,65],[`put`,4,56],[`put`,2,8],[`get`,4],[`put`,4,84],[`get`,1],[`put`,2,22],[`get`,2],[`get`,2],[`get`,2],[`get`,2],[`get`,2],[`put`,1,11],[`put`,3,34],[`put`,1,67],[`get`,3],[`get`,4],[`put`,4,52],[`put`,3,38],[`get`,4],[`get`,4],[`put`,3,40],[`put`,1,66],[`get`,1],[`put`,2,30],[`get`,2],[`get`,4],[`put`,2,91],[`get`,1],[`put`,1,32],[`put`,2,92],[`get`,3],[`get`,4]]],expected:[-1,94,13,-1,56,-1,22,22,22,22,22,34,-1,52,52,66,30,-1,66,-1,-1],hidden:!0}],compare:`exact`,hints:[`A map gives O(1) lookup by key, but it cannot tell you which key is the oldest. A list kept in order of use can, but moving an item to the end is O(n) in an array.`,`Combine them: a doubly linked list ordered from least to most recently used, plus a map from key to its list node. With prev and next pointers, any node can be unlinked and moved to the end in O(1).`,`Two sentinel nodes, a head before the oldest entry and a tail after the newest, remove every empty-list special case. Store the key inside each node so that evicting head.next can also delete it from the map.`],solution:{javascript:`function lruCacheOps(capacity, ops) {
  const nodes = new Map() // key -> list node
  const head = { prev: null, next: null } // head.next is the least recently used
  const tail = { prev: null, next: null } // tail.prev is the most recently used
  head.next = tail
  tail.prev = head
  const unlink = (node) => {
    node.prev.next = node.next
    node.next.prev = node.prev
  }
  const append = (node) => {
    node.prev = tail.prev
    node.next = tail
    tail.prev.next = node
    tail.prev = node
  }
  const out = []
  for (const op of ops) {
    if (op[0] === 'get') {
      const node = nodes.get(op[1])
      if (!node) {
        out.push(-1)
      } else {
        unlink(node)
        append(node) // now the most recent
        out.push(node.value)
      }
    } else {
      const [, key, value] = op
      if (nodes.has(key)) {
        const node = nodes.get(key)
        node.value = value
        unlink(node)
        append(node)
      } else {
        if (nodes.size === capacity) {
          const oldest = head.next
          unlink(oldest)
          nodes.delete(oldest.key)
        }
        const node = { key, value, prev: null, next: null }
        nodes.set(key, node)
        append(node)
      }
    }
  }
  return out
}
`,python:`class Node:
    def __init__(self, key=0, value=0):
        self.key = key
        self.value = value
        self.prev = None
        self.next = None


def lru_cache_ops(capacity, ops):
    nodes = {}                          # key -> list node
    head, tail = Node(), Node()         # head.next is the least recent, tail.prev the most recent
    head.next, tail.prev = tail, head

    def unlink(node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def append(node):                   # insert just before the tail
        node.prev, node.next = tail.prev, tail
        tail.prev.next = node
        tail.prev = node

    out = []
    for op in ops:
        if op[0] == "get":
            node = nodes.get(op[1])
            if node is None:
                out.append(-1)
            else:
                unlink(node)
                append(node)            # now the most recent
                out.append(node.value)
        else:
            key, value = op[1], op[2]
            if key in nodes:
                node = nodes[key]
                node.value = value
                unlink(node)
                append(node)
            else:
                if len(nodes) == capacity:
                    oldest = head.next
                    unlink(oldest)
                    del nodes[oldest.key]
                node = Node(key, value)
                nodes[key] = node
                append(node)
    return out
`},explanation:`Each structure covers the other's weakness. The map finds a key's node in O(1); the doubly linked list keeps entries in order of use and lets any node be cut out and re-attached at the end in O(1), because the node knows both neighbors. The least recently used entry is always head.next. Sentinels mean unlink and append never check for empty lists. In Python, collections.OrderedDict with move_to_end and popitem(last=False) packages the same idea, and in JavaScript a Map's insertion order can be used by deleting and re-setting a key, but interviewers usually want to see the list built by hand.`,complexity:{time:`O(1) average per operation`,space:`O(capacity)`}}],be={set:O,title:k,challenges:ye},xe=e({challenges:()=>N,default:()=>Se,description:()=>M,set:()=>A,title:()=>j}),A=`prefix-sums-matrix`,j=`Prefix sums and matrices`,M=`Range sums in O(1), counting subarrays with a running total and a map, range updates with difference arrays, and the classic grid walks.`,N=[{id:`range-sum-queries`,title:`Range Sum Queries`,difficulty:`easy`,pattern:`Prefix sums`,topic:`swe-advanced-structures`,tags:[`array`,`prefix sum`],prompt:"Given an integer list `nums` and a list of `queries`, where each query `[left, right]` asks for the sum of `nums[left]` through `nums[right]` inclusive, return the answers in order.\n\nThere can be as many queries as numbers, so adding up each range from scratch is O(n) per query. Do O(n) preparation once and answer every query in O(1).",examples:[{input:`nums = [3, -1, 4, 1, -5, 9], queries = [[0, 2], [1, 4], [3, 3], [0, 5]]`,output:`[6, -1, 1, 11]`,explain:`3 - 1 + 4 = 6, then -1 + 4 + 1 - 5 = -1, then the single value 1, then the whole list.`},{input:`nums = [2, 2, 2], queries = [[0, 0], [0, 2], [1, 2]]`,output:`[2, 6, 4]`}],constraints:[`1 <= nums.length <= 10^5`,`0 <= queries.length <= 10^5`,`0 <= left <= right < nums.length`],function:{javascript:`rangeSums`,python:`range_sums`},params:[`nums`,`queries`],starter:{javascript:`function rangeSums(nums, queries) {
  // your code here
}
`,python:`def range_sums(nums, queries):
    # your code here
    pass
`},tests:[{args:[[3,-1,4,1,-5,9],[[0,2],[1,4],[3,3],[0,5]]],expected:[6,-1,1,11]},{args:[[2,2,2],[[0,0],[0,2],[1,2]]],expected:[2,6,4]},{args:[[5,0,-5],[]],expected:[],hidden:!0},{args:[[7],[[0,0]]],expected:[7],hidden:!0},{args:[[-4,-4,-4,-4],[[0,3],[1,2],[3,3]]],expected:[-16,-8,-4],hidden:!0},{args:[[-5,12,15,-10,-5,-6,15,-4,5,15,9,15,13,20,1],[[0,4],[11,14],[7,8],[5,13],[0,6],[2,14],[2,12],[6,13]]],expected:[7,49,1,82,16,83,62,88],hidden:!0}],compare:`exact`,hints:["Precompute `prefix[i]`, the sum of the first i numbers, with `prefix[0] = 0`.","The sum from left to right inclusive is `prefix[right + 1] - prefix[left]`. The extra leading 0 means a range that starts at index 0 needs no special case."],solution:{javascript:`function rangeSums(nums, queries) {
  const prefix = [0] // prefix[i] = sum of the first i numbers
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x)
  return queries.map(([left, right]) => prefix[right + 1] - prefix[left])
}
`,python:`def range_sums(nums, queries):
    prefix = [0]                        # prefix[i] = sum of the first i numbers
    for x in nums:
        prefix.append(prefix[-1] + x)
    return [prefix[right + 1] - prefix[left] for left, right in queries]
`},explanation:`prefix[i] holds the sum of nums[0..i-1], so the sum of nums[left..right] is everything up to right minus everything before left: prefix[right + 1] - prefix[left]. Building the list is one O(n) pass and each query is one subtraction. Making the list one longer than nums, with a leading 0, removes the special case for ranges that start at index 0.`,complexity:{time:`O(n + q) for q queries`,space:`O(n)`}},{id:`subarray-sum-equals-k`,title:`Count Subarrays That Sum to k`,difficulty:`medium`,pattern:`Prefix sums plus a hash map`,topic:`swe-advanced-structures`,tags:[`array`,`prefix sum`,`hash map`],prompt:"Given an integer list `nums` and an integer `k`, return how many contiguous, non-empty subarrays add up to exactly `k`. The values can be negative or zero, so a sliding window will not work. Aim for O(n).",examples:[{input:`nums = [1, 2, 1, 2, 1], k = 3`,output:`4`,explain:`[1, 2] and [2, 1] each appear twice.`},{input:`nums = [3, -3, 3, -3], k = 0`,output:`4`,explain:`[3, -3] twice, [-3, 3] once, and the whole list.`}],constraints:[`1 <= nums.length <= 2 * 10^4`,`-1000 <= nums[i] <= 1000`,`-10^7 <= k <= 10^7`],function:{javascript:`subarraySum`,python:`subarray_sum`},params:[`nums`,`k`],starter:{javascript:`function subarraySum(nums, k) {
  // your code here
}
`,python:`def subarray_sum(nums, k):
    # your code here
    pass
`},tests:[{args:[[1,2,1,2,1],3],expected:4},{args:[[3,-3,3,-3],0],expected:4},{args:[[1,1,1],2],expected:2},{args:[[0,0,0],0],expected:6,hidden:!0},{args:[[5],5],expected:1,hidden:!0},{args:[[5],0],expected:0,hidden:!0},{args:[[-1,-1,1],0],expected:1,hidden:!0},{args:[[2,-1,2,-1,2],-1],expected:2,hidden:!0},{args:[[0,-2,1,-2,3,-1,-1,-1,3,2,-3,0,-1,-1,-3,0,0,-1,-2,-1,2,-3,1,2,-3,2,-2,-1,-3,0],2],expected:17,hidden:!0}],compare:`exact`,hints:["A subarray from i to j sums to `prefix(j) - prefix(i - 1)`. So a subarray ending here sums to k exactly when an earlier running total equals `running - k`.","Keep a map from each running total to how many times it has appeared so far. At every step, add `count[running - k]` to the answer, then record `running`.","Seed the map with `{0: 1}`: the empty prefix lets subarrays that start at index 0 be counted."],solution:{javascript:`function subarraySum(nums, k) {
  const seen = new Map([[0, 1]]) // running total -> how many times seen
  let running = 0
  let count = 0
  for (const x of nums) {
    running += x
    count += seen.get(running - k) ?? 0 // earlier totals that leave exactly k
    seen.set(running, (seen.get(running) ?? 0) + 1)
  }
  return count
}
`,python:`def subarray_sum(nums, k):
    seen = {0: 1}                       # running total -> how many times seen
    running = 0
    count = 0
    for x in nums:
        running += x
        count += seen.get(running - k, 0)   # earlier totals that leave exactly k
        seen[running] = seen.get(running, 0) + 1
    return count
`},explanation:`Each subarray is the difference of two prefix totals. Walking left to right, the subarrays ending at the current index that sum to k correspond one to one with earlier prefix totals equal to running - k, and the map counts those in O(1). Look up before recording the current total so a subarray is never empty. A sliding window fails here because adding a negative number can shrink the sum, so a window that is too big can become valid again.`,complexity:{time:`O(n)`,space:`O(n)`}},{id:`apply-range-increments`,title:`Apply Range Increments`,difficulty:`medium`,pattern:`Difference array`,topic:`swe-advanced-structures`,tags:[`array`,`prefix sum`,`difference array`],prompt:"Start with a list of `n` zeros. Each entry of `updates` is `[start, end, delta]`: add `delta` to every position from `start` to `end` inclusive. Return the list after all of the updates.\n\nApplying each update position by position costs O(n) per update. Aim for O(n + u) in total for u updates.",examples:[{input:`n = 5, updates = [[1, 3, 2], [2, 4, 3], [0, 2, -2]]`,output:`[-2, 0, 3, 5, 3]`,explain:`Position 2 gets all three updates: 2 + 3 - 2 = 3.`},{input:`n = 4, updates = []`,output:`[0, 0, 0, 0]`}],constraints:[`1 <= n <= 10^5`,`0 <= updates.length <= 10^5`,`0 <= start <= end < n`,`-1000 <= delta <= 1000`],function:{javascript:`applyIncrements`,python:`apply_increments`},params:[`n`,`updates`],starter:{javascript:`function applyIncrements(n, updates) {
  // your code here
}
`,python:`def apply_increments(n, updates):
    # your code here
    pass
`},tests:[{args:[5,[[1,3,2],[2,4,3],[0,2,-2]]],expected:[-2,0,3,5,3]},{args:[4,[]],expected:[0,0,0,0]},{args:[1,[[0,0,5],[0,0,-1]]],expected:[4],hidden:!0},{args:[6,[[0,5,1]]],expected:[1,1,1,1,1,1],hidden:!0},{args:[6,[[5,5,10],[0,0,-10],[2,3,4]]],expected:[-10,0,4,4,0,10],hidden:!0},{args:[15,[[5,8,4],[0,12,-1],[2,13,7],[3,4,-4],[3,8,-5],[3,9,3],[0,13,6],[5,8,9],[7,13,7],[2,5,5]]],expected:[5,5,17,11,11,28,23,30,30,22,19,19,19,20,0],hidden:!0}],compare:`exact`,hints:[`Do not touch every position. Record only where each change starts and where it stops.`,"Keep a difference list `diff` of length n + 1. For `[start, end, delta]` do `diff[start] += delta` and `diff[end + 1] -= delta`.","A running sum over `diff` turns those marks back into the final values: the running total at position i is the result for i."],solution:{javascript:`function applyIncrements(n, updates) {
  const diff = new Array(n + 1).fill(0)
  for (const [start, end, delta] of updates) {
    diff[start] += delta // the change begins here
    diff[end + 1] -= delta // and stops after end
  }
  const out = []
  let running = 0
  for (let i = 0; i < n; i++) {
    running += diff[i]
    out.push(running)
  }
  return out
}
`,python:`def apply_increments(n, updates):
    diff = [0] * (n + 1)
    for start, end, delta in updates:
        diff[start] += delta            # the change begins here
        diff[end + 1] -= delta          # and stops after end
    out = []
    running = 0
    for i in range(n):
        running += diff[i]
        out.append(running)
    return out
`},explanation:`A difference list stores how much each position differs from the one before it. A range update changes only two of those differences: +delta where the range starts and -delta just after it ends. A prefix sum over the differences rebuilds the values. The extra slot at index n absorbs updates that end on the last position.`,complexity:{time:`O(n + u)`,space:`O(n)`}},{id:`matrix-region-sums`,title:`Rectangle Sums in a Grid`,difficulty:`medium`,pattern:`2D prefix sums`,topic:`swe-advanced-structures`,tags:[`matrix`,`prefix sum`],prompt:"Given a grid of integers `matrix` and a list of `queries`, each `[r1, c1, r2, c2]` naming the top-left cell `(r1, c1)` and the bottom-right cell `(r2, c2)` of a rectangle, return the sum of the values inside each rectangle, in order.\n\nPrepare in O(rows * cols) so that every query takes O(1).",examples:[{input:`matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], queries = [[0, 0, 1, 1], [1, 1, 2, 2], [0, 0, 2, 2], [2, 0, 2, 2]]`,output:`[12, 28, 45, 24]`,explain:`The top-left 2 x 2 block is 1 + 2 + 4 + 5 = 12, and the bottom row is 7 + 8 + 9 = 24.`},{input:`matrix = [[3, -1], [0, 2], [5, -4]], queries = [[0, 0, 2, 1], [1, 0, 2, 0], [0, 1, 0, 1]]`,output:`[5, 5, -1]`}],constraints:[`1 <= rows, cols <= 200`,`0 <= queries.length <= 10^4`,`0 <= r1 <= r2 < rows and 0 <= c1 <= c2 < cols`],function:{javascript:`regionSums`,python:`region_sums`},params:[`matrix`,`queries`],starter:{javascript:`function regionSums(matrix, queries) {
  // your code here
}
`,python:`def region_sums(matrix, queries):
    # your code here
    pass
`},tests:[{args:[[[1,2,3],[4,5,6],[7,8,9]],[[0,0,1,1],[1,1,2,2],[0,0,2,2],[2,0,2,2]]],expected:[12,28,45,24]},{args:[[[3,-1],[0,2],[5,-4]],[[0,0,2,1],[1,0,2,0],[0,1,0,1]]],expected:[5,5,-1]},{args:[[[42]],[[0,0,0,0]]],expected:[42],hidden:!0},{args:[[[1,-2,3,-4,5]],[[0,0,0,4],[0,1,0,3],[0,4,0,4]]],expected:[3,-3,5],hidden:!0},{args:[[[2],[4],[6]],[[0,0,2,0],[1,0,2,0]]],expected:[12,10],hidden:!0},{args:[[[7,5,1,8,8,3],[6,-9,-4,-5,5,-9],[1,0,2,-2,0,-5],[-7,-3,7,0,9,8],[-4,1,-4,3,-2,5]],[[1,2,3,4],[1,2,1,5],[0,3,1,3],[0,1,4,2],[1,0,4,3],[0,2,2,3],[0,0,3,1]]],expected:[12,-13,3,-4,-18,0,0],hidden:!0}],compare:`exact`,hints:["Build `P` with one extra row and column of zeros, where `P[r + 1][c + 1]` is the sum of the rectangle from (0, 0) to (r, c).","Fill it with inclusion and exclusion: `P[r + 1][c + 1] = matrix[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]`. The top-left block was added twice, so subtract it once.","A query is the big rectangle minus the strip above and the strip to the left, plus the corner that was removed twice: `P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]`."],solution:{javascript:`function regionSums(matrix, queries) {
  const rows = matrix.length
  const cols = matrix[0].length
  // P[r][c] = sum of the block above and left of (r, c), exclusive; row 0 and column 0 stay 0
  const P = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0))
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      P[r + 1][c + 1] = matrix[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]
    }
  }
  return queries.map(([r1, c1, r2, c2]) => P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1])
}
`,python:`def region_sums(matrix, queries):
    rows, cols = len(matrix), len(matrix[0])
    # P[r][c] = sum of the block above and left of (r, c), exclusive; row 0 and column 0 stay 0
    P = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows):
        for c in range(cols):
            P[r + 1][c + 1] = matrix[r][c] + P[r][c + 1] + P[r + 1][c] - P[r][c]
    return [P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]
            for r1, c1, r2, c2 in queries]
`},explanation:`The 2D prefix table stores the sum of every block anchored at the top-left corner. Building a cell adds the block above and the block to the left, which counts their overlap twice, so the overlap is subtracted once. A query uses the same inclusion and exclusion in reverse: four table reads per rectangle. The padding row and column of zeros remove every special case for rectangles that touch the top or left edge.`,complexity:{time:`O(rows * cols + q)`,space:`O(rows * cols)`}},{id:`spiral-order`,title:`Spiral Order`,difficulty:`medium`,pattern:`Shrinking boundaries, layer by layer`,topic:`swe-advanced-structures`,tags:[`matrix`,`simulation`],prompt:"Given a grid `matrix` with `rows` rows and `cols` columns, return all of its values in spiral order: start at the top-left corner, go right along the top row, down the right column, left along the bottom row and up the left column, then keep circling inward until every value has been listed exactly once.",examples:[{input:`matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]`,output:`[1, 2, 3, 6, 9, 8, 7, 4, 5]`,explain:`One full lap, then the center.`},{input:`matrix = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]`,output:`[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]`,explain:`The inner layer is the single row 6, 7, which is walked only once.`}],constraints:[`1 <= rows, cols <= 10`,`-100 <= matrix[r][c] <= 100`],function:{javascript:`spiralOrder`,python:`spiral_order`},params:[`matrix`],starter:{javascript:`function spiralOrder(matrix) {
  // your code here
}
`,python:`def spiral_order(matrix):
    # your code here
    pass
`},tests:[{args:[[[1,2,3],[4,5,6],[7,8,9]]],expected:[1,2,3,6,9,8,7,4,5]},{args:[[[1,2,3,4],[5,6,7,8],[9,10,11,12]]],expected:[1,2,3,4,8,12,11,10,9,5,6,7]},{args:[[[7,-1,4,0]]],expected:[7,-1,4,0],hidden:!0},{args:[[[1],[2],[3],[4]]],expected:[1,2,3,4],hidden:!0},{args:[[[5]]],expected:[5],hidden:!0},{args:[[[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]],expected:[1,2,3,4,8,12,16,15,14,13,9,5,6,7,11,10],hidden:!0},{args:[[[1,2,3,4,5],[6,7,8,9,10]]],expected:[1,2,3,4,5,10,9,8,7,6],hidden:!0},{args:[[[1,2,3],[4,5,6],[7,8,9],[10,11,12],[13,14,15]]],expected:[1,2,3,6,9,12,15,14,13,10,7,4,5,8,11],hidden:!0},{args:[[[-40,25,-28,37,36,-30],[1,8,50,45,6,9],[8,-18,-19,-26,27,-3],[12,-23,-23,-1,46,-39]]],expected:[-40,25,-28,37,36,-30,9,-3,-39,46,-1,-23,-23,12,8,1,8,50,45,6,27,-26,-19,-18],hidden:!0}],compare:`exact`,hints:["Track four boundaries: `top`, `bottom`, `left` and `right`. Each lap walks the outer layer and then pulls those boundaries inward.","Walk the top row and do `top += 1`, walk the right column and do `right -= 1`, then the bottom row and the left column the same way.","Thin grids are the trap. Before walking the bottom row check `top <= bottom`, and before walking the left column check `left <= right`, or a single remaining row or column is listed twice."],solution:{javascript:`function spiralOrder(matrix) {
  const out = []
  let top = 0
  let bottom = matrix.length - 1
  let left = 0
  let right = matrix[0].length - 1
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) out.push(matrix[top][c])
    top++
    for (let r = top; r <= bottom; r++) out.push(matrix[r][right])
    right--
    if (top <= bottom) {
      for (let c = right; c >= left; c--) out.push(matrix[bottom][c])
      bottom--
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) out.push(matrix[r][left])
      left++
    }
  }
  return out
}
`,python:`def spiral_order(matrix):
    out = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):        # top row, left to right
            out.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):        # right column, downward
            out.append(matrix[r][right])
        right -= 1
        if top <= bottom:                       # bottom row, right to left
            for c in range(right, left - 1, -1):
                out.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:                       # left column, upward
            for r in range(bottom, top - 1, -1):
                out.append(matrix[r][left])
            left += 1
    return out
`},explanation:`Four boundaries describe the unvisited layer. Each side is walked once and its boundary moves inward right after, so nothing is visited twice. The two extra checks matter when the remaining area is a single row or a single column: after the top row and right column are taken, there may be no bottom row or left column left to walk. Another valid approach steps in one direction and turns right whenever the next cell is outside the grid or already visited.`,complexity:{time:`O(rows * cols)`,space:`O(1) besides the output`}},{id:`rotate-image`,title:`Rotate an Image`,difficulty:`medium`,pattern:`Transpose, then reverse each row`,topic:`swe-advanced-structures`,tags:[`matrix`,`in-place`],prompt:"An image is stored as an `n x n` grid `matrix`. Rotate it 90 degrees clockwise **in place**: change the values inside `matrix` itself instead of building a second grid. Return `matrix` when you are done so the tests can check it.",examples:[{input:`matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]`,output:`[[7, 4, 1], [8, 5, 2], [9, 6, 3]]`,explain:`The first column, read from the bottom up, becomes the first row.`},{input:`matrix = [[1, 2], [3, 4]]`,output:`[[3, 1], [4, 2]]`}],constraints:[`1 <= n <= 20`,`-1000 <= matrix[r][c] <= 1000`],function:{javascript:`rotateImage`,python:`rotate_image`},params:[`matrix`],starter:{javascript:`function rotateImage(matrix) {
  // your code here
}
`,python:`def rotate_image(matrix):
    # your code here
    pass
`},tests:[{args:[[[1,2,3],[4,5,6],[7,8,9]]],expected:[[7,4,1],[8,5,2],[9,6,3]]},{args:[[[1,2],[3,4]]],expected:[[3,1],[4,2]]},{args:[[[9]]],expected:[[9]],hidden:!0},{args:[[[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]],expected:[[13,9,5,1],[14,10,6,2],[15,11,7,3],[16,12,8,4]],hidden:!0},{args:[[[49,-50,39,-8,20],[-87,70,29,-45,55],[-43,-26,25,78,-45],[-15,13,-81,-34,-50],[-58,-77,14,98,38]]],expected:[[-58,-15,-43,-87,49],[-77,13,-26,70,-50],[14,-81,25,29,39],[98,-34,78,-45,-8],[38,-50,-45,55,20]],hidden:!0},{args:[[[0,-1],[-2,0]]],expected:[[-2,0],[0,-1]],hidden:!0}],compare:`exact`,hints:[`Look at where row 0 ends up: it becomes the last column. Two simple in-place moves combine into that.`,"Transpose first: swap `matrix[r][c]` with `matrix[c][r]` for every `c > r`, so rows become columns.",`Then reverse each row. Transpose plus reverse rows is a clockwise turn; transpose plus reverse columns would turn it counterclockwise.`],solution:{javascript:`function rotateImage(matrix) {
  const n = matrix.length
  for (let r = 0; r < n; r++) {
    for (let c = r + 1; c < n; c++) {
      ;[matrix[r][c], matrix[c][r]] = [matrix[c][r], matrix[r][c]] // transpose
    }
  }
  for (const row of matrix) row.reverse() // mirror left to right
  return matrix
}
`,python:`def rotate_image(matrix):
    n = len(matrix)
    for r in range(n):
        for c in range(r + 1, n):               # only above the diagonal, or you swap twice
            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]
    for row in matrix:
        row.reverse()                           # mirror left to right
    return matrix
`},explanation:`A clockwise turn sends the value at (r, c) to (c, n - 1 - r). Transposing sends (r, c) to (c, r), and reversing each row then sends (c, r) to (c, n - 1 - r), so the two steps together are exactly the rotation, using O(1) extra space. Swapping only above the diagonal matters: looping over every pair would swap each one twice and undo the transpose.`,complexity:{time:`O(n^2)`,space:`O(1)`}},{id:`set-matrix-zeroes`,title:`Set Matrix Zeroes`,difficulty:`medium`,pattern:`Mark first, then write`,topic:`swe-advanced-structures`,tags:[`matrix`,`in-place`],prompt:"Given a grid `matrix`, find every cell that holds `0` and set the whole row and the whole column of that cell to `0`. Only zeros that were in the original grid count: a zero you write must not wipe out further rows and columns. Change `matrix` in place and return it.",examples:[{input:`matrix = [[5, 0, 3], [2, 4, 6], [7, 8, 9]]`,output:`[[0, 0, 0], [2, 0, 6], [7, 0, 9]]`,explain:`Row 0 and column 1 are cleared.`},{input:`matrix = [[1, 2, 3, 4], [5, 0, 7, 8], [9, 10, 11, 0]]`,output:`[[1, 0, 3, 0], [0, 0, 0, 0], [0, 0, 0, 0]]`,explain:`Rows 1 and 2 and columns 1 and 3 are cleared. Only the original two zeros count.`}],constraints:[`1 <= rows, cols <= 200`,`-2^31 <= matrix[r][c] <= 2^31 - 1`],function:{javascript:`setZeroes`,python:`set_zeroes`},params:[`matrix`],starter:{javascript:`function setZeroes(matrix) {
  // your code here
}
`,python:`def set_zeroes(matrix):
    # your code here
    pass
`},tests:[{args:[[[5,0,3],[2,4,6],[7,8,9]]],expected:[[0,0,0],[2,0,6],[7,0,9]]},{args:[[[1,2,3,4],[5,0,7,8],[9,10,11,0]]],expected:[[1,0,3,0],[0,0,0,0],[0,0,0,0]]},{args:[[[0]]],expected:[[0]],hidden:!0},{args:[[[1]]],expected:[[1]],hidden:!0},{args:[[[1,0]]],expected:[[0,0]],hidden:!0},{args:[[[3],[0],[4]]],expected:[[0],[0],[0]],hidden:!0},{args:[[[0,0],[0,0]]],expected:[[0,0],[0,0]],hidden:!0},{args:[[[1,2,0],[4,5,6]]],expected:[[0,0,0],[4,5,0]],hidden:!0},{args:[[[4,6,8,0,7],[7,3,4,7,9],[0,3,8,7,7],[5,7,4,6,8],[0,6,4,8,7]]],expected:[[0,0,0,0,0],[0,3,4,0,9],[0,0,0,0,0],[0,7,4,0,8],[0,0,0,0,0]],hidden:!0}],compare:`exact`,hints:[`If you write zeros while you scan, a new zero looks exactly like an original one and wipes out rows it should not. Find first, write second.`,`First pass: record which rows and which columns contain a zero, in two sets or two boolean lists.`,`Second pass: set a cell to 0 when its row or its column was recorded. For O(1) extra space, the follow-up stores those marks in row 0 and column 0 themselves, plus one flag for column 0.`],solution:{javascript:`function setZeroes(matrix) {
  const zeroRows = new Set()
  const zeroCols = new Set()
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[0].length; c++) {
      if (matrix[r][c] === 0) {
        zeroRows.add(r)
        zeroCols.add(c)
      }
    }
  }
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[0].length; c++) {
      if (zeroRows.has(r) || zeroCols.has(c)) matrix[r][c] = 0
    }
  }
  return matrix
}
`,python:`def set_zeroes(matrix):
    rows, cols = len(matrix), len(matrix[0])
    zero_rows, zero_cols = set(), set()
    for r in range(rows):                   # pass 1: find the original zeros
        for c in range(cols):
            if matrix[r][c] == 0:
                zero_rows.add(r)
                zero_cols.add(c)
    for r in range(rows):                   # pass 2: write
        for c in range(cols):
            if r in zero_rows or c in zero_cols:
                matrix[r][c] = 0
    return matrix
`},explanation:`Separating the scan from the writes is what keeps written zeros from spreading. The first pass remembers which rows and columns to clear, the second pass clears them. This uses O(rows + cols) extra space. The classic follow-up gets O(1) space by keeping those marks in the first row and first column of the grid itself, with one extra flag because cell (0, 0) cannot mark both its row and its column.`,complexity:{time:`O(rows * cols)`,space:`O(rows + cols)`}}],Se={set:A,title:j,description:M,challenges:N},Ce=e({challenges:()=>L,default:()=>we,description:()=>I,order:()=>5,set:()=>P,title:()=>F}),P=`rover-ops`,F=`Rover operations`,I=`Space-flavored problems: drive, steer, check telemetry and plan routes. The patterns are the same ones interviews use.`,L=[{id:`rover-commands`,title:`Rover Commands`,difficulty:`easy`,pattern:`Simulation`,topic:`loops-functions`,tags:[`simulation`,`modulo`],prompt:'A rover starts at `(0, 0)` facing north. It gets a string of commands:\n- `"F"`: drive one square forward\n- `"L"`: turn left on the spot\n- `"R"`: turn right on the spot\n\nNorth is `+y` and east is `+x`. Return where it ends up as `[x, y, facing]`, with facing as `"N"`, `"E"`, `"S"` or `"W"`.',examples:[{input:`commands = "FFRFF"`,output:`[2, 2, "E"]`,explain:`Two north, turn to face east, two east.`},{input:`commands = "LF"`,output:`[-1, 0, "W"]`,explain:`Turn to face west, then drive one square.`}],constraints:[`0 <= commands.length <= 1000`],function:{javascript:`roverCommands`,python:`rover_commands`},params:[`commands`],starter:{javascript:`function roverCommands(commands) {
  // your code here
}
`,python:`def rover_commands(commands):
    # your code here
    pass
`},tests:[{args:[`FFRFF`],expected:[2,2,`E`]},{args:[`LF`],expected:[-1,0,`W`]},{args:[``],expected:[0,0,`N`],hidden:!0},{args:[`RRRR`],expected:[0,0,`N`],hidden:!0},{args:[`FLFLFLF`],expected:[0,0,`E`],hidden:!0},{args:[`RFFFRFFLF`],expected:[4,-2,`E`],hidden:!0}],hints:[`Keep the facing as a number from 0 to 3 in the order N, E, S, W.`,"Turning right adds 1, turning left subtracts 1, and `% 4` wraps it around.","Keep a list of moves in the same order, so `step[d]` is the change in x and y."],solution:{javascript:`function roverCommands(commands) {
  const dirs = 'NESW'
  const step = [[0, 1], [1, 0], [0, -1], [-1, 0]]
  let x = 0
  let y = 0
  let d = 0
  for (const c of commands) {
    if (c === 'R') d = (d + 1) % 4
    else if (c === 'L') d = (d + 3) % 4
    else {
      x += step[d][0]
      y += step[d][1]
    }
  }
  return [x, y, dirs[d]]
}
`,python:`def rover_commands(commands):
    dirs = 'NESW'
    step = [(0, 1), (1, 0), (0, -1), (-1, 0)]
    x = y = d = 0
    for c in commands:
        if c == 'R':
            d = (d + 1) % 4
        elif c == 'L':
            d = (d - 1) % 4
        else:
            x += step[d][0]
            y += step[d][1]
    return [x, y, dirs[d]]
`},explanation:`Storing the direction as a number turns every turn into arithmetic. A second list, in the same order, says how each direction moves the rover.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`clamp-and-steer`,title:`Clamp and Steer`,difficulty:`easy`,pattern:`Control loop`,topic:`loops-functions`,tags:[`control`,`clamp`],prompt:"A wheel is at angle `current` and should be at `target` (whole degrees). Each tick the controller turns it toward the target, but never by more than `max_step` degrees.\n\nReturn the list of angles after each tick, ending when the wheel is on target. If it is already there, return an empty list.",examples:[{input:`current = 0, target = 25, max_step = 10`,output:`[10, 20, 25]`,explain:`Two full steps of 10, then the last 5.`},{input:`current = 10, target = -5, max_step = 6`,output:`[4, -2, -5]`,explain:`It turns the other way, with a last step of 3.`}],constraints:[`-360 <= current, target <= 360`,`1 <= max_step <= 90`],function:{javascript:`clampAndSteer`,python:`clamp_and_steer`},params:[`current`,`target`,`max_step`],starter:{javascript:`function clampAndSteer(current, target, max_step) {
  // your code here
}
`,python:`def clamp_and_steer(current, target, max_step):
    # your code here
    pass
`},tests:[{args:[0,25,10],expected:[10,20,25]},{args:[10,-5,6],expected:[4,-2,-5]},{args:[7,7,3],expected:[],hidden:!0},{args:[0,3,3],expected:[3],hidden:!0},{args:[-20,20,15],expected:[-5,10,20],hidden:!0},{args:[0,1,90],expected:[1],hidden:!0}],hints:["The error is `target - current`. Its sign tells you which way to turn.","Limit the step with `max(-max_step, min(max_step, error))`.","The last step may be smaller than `max_step`. The clamp handles that for you."],solution:{javascript:`function clampAndSteer(current, target, max_step) {
  const log = []
  while (current !== target) {
    const error = target - current
    current += Math.max(-max_step, Math.min(max_step, error))
    log.push(current)
  }
  return log
}
`,python:`def clamp_and_steer(current, target, max_step):
    log = []
    while current != target:
        error = target - current
        current += max(-max_step, min(max_step, error))
        log.append(current)
    return log
`},explanation:`Each tick computes the error, limits it, and applies it. The clamp keeps big errors safe and lets the final small step land exactly on target.`,complexity:{time:`O(d / max_step), where d is the distance`,space:`O(d / max_step) for the log`}},{id:`telemetry-checksum`,title:`Telemetry Checksum`,difficulty:`easy`,pattern:`Arrays`,topic:`loops-functions`,tags:[`bytes`,`validation`],prompt:`Each packet from the rover is a list of bytes. The last byte is a checksum: the sum of all the bytes before it, modulo 256.

Return how many packets are good. A packet with fewer than 2 bytes is always bad.`,examples:[{input:`packets = [[1, 2, 3], [5, 5, 9]]`,output:`1`,explain:`1 + 2 = 3 is good. 5 + 5 = 10, not 9.`},{input:`packets = [[200, 100, 44]]`,output:`1`,explain:`300 % 256 = 44.`}],constraints:[`0 <= packets.length <= 1000`,`0 <= byte <= 255`],function:{javascript:`countGoodPackets`,python:`count_good_packets`},params:[`packets`],starter:{javascript:`function countGoodPackets(packets) {
  // your code here
}
`,python:`def count_good_packets(packets):
    # your code here
    pass
`},tests:[{args:[[[1,2,3],[5,5,9]]],expected:1},{args:[[[200,100,44]]],expected:1},{args:[[]],expected:0,hidden:!0},{args:[[[7],[]]],expected:0,hidden:!0},{args:[[[0,0],[255,1,0],[10,20,31],[128,128,0]]],expected:3,hidden:!0}],hints:[`Split each packet in two: everything except the last byte, and the last byte.`,`Skip packets that are too short before you look at the last byte.`],solution:{javascript:`function countGoodPackets(packets) {
  let good = 0
  for (const p of packets) {
    if (p.length < 2) continue
    let sum = 0
    for (let i = 0; i < p.length - 1; i++) sum += p[i]
    if (sum % 256 === p[p.length - 1]) good++
  }
  return good
}
`,python:`def count_good_packets(packets):
    good = 0
    for p in packets:
        if len(p) < 2:
            continue
        if sum(p[:-1]) % 256 == p[-1]:
            good += 1
    return good
`},explanation:`For each packet, add every byte but the last and compare the result modulo 256 with the last one. Checking the length first avoids reading a byte that is not there.`,complexity:{time:`O(n) over all bytes`,space:`O(1)`}},{id:`moving-average-filter`,title:`Moving Average Filter`,difficulty:`easy`,pattern:`Sliding window`,topic:`swe-sliding-window`,tags:[`sliding window`,`sensors`],prompt:`A sensor is noisy. Smooth it by replacing each reading with the average of the last \`k\` readings, including the current one. Near the start, average however many there are.

Return the smoothed list.`,examples:[{input:`readings = [2, 4, 9, 2], k = 2`,output:`[2.0, 3.0, 6.5, 5.5]`,explain:`(2), (2+4)/2, (4+9)/2, (9+2)/2.`},{input:`readings = [10, 20, 30], k = 3`,output:`[10.0, 15.0, 20.0]`,explain:`The window is not full until the third reading.`}],constraints:[`0 <= readings.length <= 10^4`,`1 <= k <= 1000`],function:{javascript:`movingAverage`,python:`moving_average`},params:[`readings`,`k`],starter:{javascript:`function movingAverage(readings, k) {
  // your code here
}
`,python:`def moving_average(readings, k):
    # your code here
    pass
`},tests:[{args:[[2,4,9,2],2],expected:[2,3,6.5,5.5]},{args:[[10,20,30],3],expected:[10,15,20]},{args:[[],3],expected:[],hidden:!0},{args:[[5],4],expected:[5],hidden:!0},{args:[[1,1,1,9,1,1],3],expected:[1,1,1,3.6666666666666665,3.6666666666666665,3.6666666666666665],hidden:!0},{args:[[-4,4,-4,4],2],expected:[-4,0,0,0],hidden:!0}],hints:[`Keep a running total instead of adding the window up again each time.`,"When the window is full, subtract the reading that just fell out: `readings[i - k]`."],solution:{javascript:`function movingAverage(readings, k) {
  const out = []
  let sum = 0
  for (let i = 0; i < readings.length; i++) {
    sum += readings[i]
    if (i >= k) sum -= readings[i - k]
    out.push(sum / Math.min(i + 1, k))
  }
  return out
}
`,python:`def moving_average(readings, k):
    out = []
    total = 0
    for i, x in enumerate(readings):
        total += x
        if i >= k:
            total -= readings[i - k]
        out.append(total / min(i + 1, k))
    return out
`},explanation:`Add the new reading, drop the one that left the window, and divide by how many are inside. Each reading is added once and removed once.`,complexity:{time:`O(n)`,space:`O(n) for the output`},compare:`float`},{id:`parse-telemetry`,title:`Parse Telemetry`,difficulty:`medium`,pattern:`Parsing`,topic:`variables-types`,tags:[`strings`,`hash map`],prompt:'The rover sends lines like `"T:21,V:12,T:23"`: fields split by commas, each one `name:value` with a whole number value (it may be negative).\n\nSome fields arrive broken: no colon, an empty name, or a value that is not a whole number. Skip those.\n\nReturn a list of `[name, value]` pairs sorted by name. If a name appears more than once, keep its last good value.',examples:[{input:`line = "T:21,V:12,T:23"`,output:`[["T", 23], ["V", 12]]`,explain:`T appears twice, so the later 23 wins.`},{input:`line = "T:21,V:oops,P"`,output:`[["T", 21]]`,explain:`V has a bad value and P has no colon, so both are skipped.`}],constraints:[`0 <= line.length <= 10^4`],function:{javascript:`parseTelemetry`,python:`parse_telemetry`},params:[`line`],starter:{javascript:`function parseTelemetry(line) {
  // your code here
}
`,python:`def parse_telemetry(line):
    # your code here
    pass
`},tests:[{args:[`T:21,V:12,T:23`],expected:[[`T`,23],[`V`,12]]},{args:[`T:21,V:oops,P`],expected:[[`T`,21]]},{args:[``],expected:[],hidden:!0},{args:[`T:-60`],expected:[[`T`,-60]],hidden:!0},{args:[`:5,A:1:2,B:3`],expected:[[`B`,3]],hidden:!0},{args:[`Z:1,A:2,M:-3,A:x`],expected:[[`A`,2],[`M`,-3],[`Z`,1]],hidden:!0},{args:[`T:-,V:7`],expected:[[`V`,7]],hidden:!0}],hints:[`Split on commas first, then split each field on the colon.`,`Check a field before you use it: two parts, a name, and digits (after an optional minus).`,`A dict keeps only the last value you store for a name.`],solution:{javascript:`function parseTelemetry(line) {
  const latest = new Map()
  for (const field of line.split(',')) {
    const parts = field.split(':')
    if (parts.length !== 2 || !parts[0]) continue
    if (!/^-?\\d+$/.test(parts[1])) continue
    latest.set(parts[0], Number(parts[1]))
  }
  return [...latest].sort((a, b) => (a[0] < b[0] ? -1 : 1))
}
`,python:`def parse_telemetry(line):
    latest = {}
    for field in line.split(','):
        parts = field.split(':')
        if len(parts) != 2 or not parts[0]:
            continue
        name, raw = parts
        digits = raw[1:] if raw.startswith('-') else raw
        if not digits.isdigit():
            continue
        latest[name] = int(raw)
    return [[name, latest[name]] for name in sorted(latest)]
`},explanation:`Validate each field before trusting it, and let the map overwrite older values. Sorting the names at the end gives a stable report.`,complexity:{time:`O(n log n) for the sort`,space:`O(n)`}},{id:`watchdog-timeouts`,title:`Watchdog Timeouts`,difficulty:`easy`,pattern:`Arrays`,topic:`loops-functions`,tags:[`timestamps`,`fault detection`],prompt:`The rover sends a heartbeat every so often. You get the times they arrived, in seconds, in increasing order. If the gap between two heartbeats is more than \`limit\` seconds, the watchdog resets the computer.

Return the start times of every gap that caused a reset.`,examples:[{input:`beats = [0, 5, 10, 30, 35], limit = 10`,output:`[10]`,explain:`The gap from 10 to 30 is 20 seconds.`},{input:`beats = [1, 2, 3], limit = 1`,output:`[]`,explain:`Every gap is exactly 1, which is allowed.`}],constraints:[`0 <= beats.length <= 10^4`,`1 <= limit <= 3600`],function:{javascript:`watchdogResets`,python:`watchdog_resets`},params:[`beats`,`limit`],starter:{javascript:`function watchdogResets(beats, limit) {
  // your code here
}
`,python:`def watchdog_resets(beats, limit):
    # your code here
    pass
`},tests:[{args:[[0,5,10,30,35],10],expected:[10]},{args:[[1,2,3],1],expected:[]},{args:[[],5],expected:[],hidden:!0},{args:[[7],5],expected:[],hidden:!0},{args:[[0,11,22,33],10],expected:[0,11,22],hidden:!0},{args:[[0,10,20],10],expected:[],hidden:!0}],hints:[`Start the loop at the second heartbeat, so there is always one before it.`,`The gap must be more than the limit, not equal to it.`],solution:{javascript:`function watchdogResets(beats, limit) {
  const out = []
  for (let i = 1; i < beats.length; i++) {
    if (beats[i] - beats[i - 1] > limit) out.push(beats[i - 1])
  }
  return out
}
`,python:`def watchdog_resets(beats, limit):
    out = []
    for i in range(1, len(beats)):
        if beats[i] - beats[i - 1] > limit:
            out.append(beats[i - 1])
    return out
`},explanation:`Compare each heartbeat with the one before it. Starting at index 1 also covers the empty and one-item lists.`,complexity:{time:`O(n)`,space:`O(n) for the output`}},{id:`rover-state-machine`,title:`Rover State Machine`,difficulty:`medium`,pattern:`State machine`,topic:`swe-clean-code`,tags:[`state machine`,`fault handling`],prompt:'A rover is always in one state: `"IDLE"`, `"DRIVE"` or `"SAFE"`. It starts in `"IDLE"`. Events change the state:\n- `"go"`: IDLE becomes DRIVE\n- `"stop"`: DRIVE becomes IDLE\n- `"fault"`: any state becomes SAFE\n- `"clear"`: SAFE becomes IDLE\n\nAny other combination is ignored. Return the state after each event.',examples:[{input:`events = ["go", "fault", "go", "clear"]`,output:`["DRIVE", "SAFE", "SAFE", "IDLE"]`,explain:`In SAFE, "go" is ignored until the fault is cleared.`},{input:`events = ["stop", "go", "go", "stop"]`,output:`["IDLE", "DRIVE", "DRIVE", "IDLE"]`,explain:`The first "stop" and the second "go" do nothing.`}],constraints:[`0 <= events.length <= 1000`],function:{javascript:`runStates`,python:`run_states`},params:[`events`],starter:{javascript:`function runStates(events) {
  // your code here
}
`,python:`def run_states(events):
    # your code here
    pass
`},tests:[{args:[[`go`,`fault`,`go`,`clear`]],expected:[`DRIVE`,`SAFE`,`SAFE`,`IDLE`]},{args:[[`stop`,`go`,`go`,`stop`]],expected:[`IDLE`,`DRIVE`,`DRIVE`,`IDLE`]},{args:[[]],expected:[],hidden:!0},{args:[[`fault`,`fault`,`clear`,`clear`]],expected:[`SAFE`,`SAFE`,`IDLE`,`IDLE`],hidden:!0},{args:[[`go`,`dance`,`stop`]],expected:[`DRIVE`,`DRIVE`,`IDLE`],hidden:!0},{args:[[`clear`,`go`,`clear`,`fault`,`stop`]],expected:[`IDLE`,`DRIVE`,`DRIVE`,`SAFE`,`SAFE`],hidden:!0}],hints:[`Put the allowed moves in a table: (state, event) to next state.`,`If the pair is not in the table, the state stays the same.`],solution:{javascript:`function runStates(events) {
  const next = { IDLE: { go: 'DRIVE' }, DRIVE: { stop: 'IDLE' }, SAFE: { clear: 'IDLE' } }
  let state = 'IDLE'
  return events.map((e) => {
    state = e === 'fault' ? 'SAFE' : next[state][e] || state
    return state
  })
}
`,python:`def run_states(events):
    table = {
        ('IDLE', 'go'): 'DRIVE',
        ('DRIVE', 'stop'): 'IDLE',
        ('SAFE', 'clear'): 'IDLE',
    }
    state = 'IDLE'
    out = []
    for e in events:
        if e == 'fault':
            state = 'SAFE'
        else:
            state = table.get((state, e), state)
        out.append(state)
    return out
`},explanation:`A table of transitions keeps every rule in one place, which is why flight software uses state machines: you can read the table and see that a faulted rover can never drive.`,complexity:{time:`O(n)`,space:`O(n) for the output`}},{id:`downlink-planner`,title:`Downlink Planner`,difficulty:`medium`,pattern:`Greedy`,topic:`swe-greedy-intervals`,tags:[`greedy`,`sorting`],prompt:"The rover has `minutes` of radio time today and a list of science files. File `i` takes `sizes[i]` minutes to send. Files cannot be split.\n\nReturn the largest number of files it can send.",examples:[{input:`sizes = [5, 2, 8, 1], minutes = 9`,output:`3`,explain:`Send 1, 2 and 5 for 8 minutes. The 8 does not fit.`},{input:`sizes = [10, 10], minutes = 9`,output:`0`,explain:`Neither file fits.`}],constraints:[`0 <= sizes.length <= 10^4`,`1 <= sizes[i] <= 1000`,`0 <= minutes <= 10^6`],function:{javascript:`downlinkPlan`,python:`downlink_plan`},params:[`sizes`,`minutes`],starter:{javascript:`function downlinkPlan(sizes, minutes) {
  // your code here
}
`,python:`def downlink_plan(sizes, minutes):
    # your code here
    pass
`},tests:[{args:[[5,2,8,1],9],expected:3},{args:[[10,10],9],expected:0},{args:[[],30],expected:0,hidden:!0},{args:[[3,3,3],9],expected:3,hidden:!0},{args:[[1,2,3,4,5],0],expected:0,hidden:!0},{args:[[4,1,1,7,2],8],expected:4,hidden:!0}],hints:[`You want as many files as possible, so which one should go first?`,`Sort by size and send the smallest until one does not fit.`],solution:{javascript:`function downlinkPlan(sizes, minutes) {
  let sent = 0
  for (const s of [...sizes].sort((a, b) => a - b)) {
    if (s > minutes) break
    minutes -= s
    sent++
  }
  return sent
}
`,python:`def downlink_plan(sizes, minutes):
    sent = 0
    for s in sorted(sizes):
        if s > minutes:
            break
        minutes -= s
        sent += 1
    return sent
`},explanation:`Sending the smallest file first always leaves the most time for the others, so no other order can fit more files. That argument is what an interviewer wants to hear for a greedy answer.`,complexity:{time:`O(n log n)`,space:`O(n) for the sorted copy`}},{id:`crater-path`,title:`Crater Path`,difficulty:`medium`,pattern:`Breadth-first search`,topic:`swe-graphs`,tags:[`grid`,`bfs`],prompt:"The map is a grid of `0` (flat) and `1` (crater). The rover starts at the top left and must reach the bottom right, driving up, down, left or right one square at a time. It cannot enter a crater.\n\nReturn the fewest moves needed, or `-1` if there is no way through.",examples:[{input:`grid = [[0, 0, 0], [1, 1, 0], [0, 0, 0]]`,output:`4`,explain:`Along the top, down the right side.`},{input:`grid = [[0, 1], [1, 0]]`,output:`-1`,explain:`Both ways out are craters.`}],constraints:[`1 <= rows, cols <= 50`],function:{javascript:`craterPath`,python:`crater_path`},params:[`grid`],starter:{javascript:`function craterPath(grid) {
  // your code here
}
`,python:`def crater_path(grid):
    # your code here
    pass
`},tests:[{args:[[[0,0,0],[1,1,0],[0,0,0]]],expected:4},{args:[[[0,1],[1,0]]],expected:-1},{args:[[[0]]],expected:0,hidden:!0},{args:[[[1]]],expected:-1,hidden:!0},{args:[[[0,0,0,0],[1,1,1,0],[0,0,0,0],[0,1,1,1],[0,0,0,0]]],expected:13,hidden:!0},{args:[[[0,0],[0,1]]],expected:-1,hidden:!0}],hints:[`Search in rings: every square 1 move away, then 2, then 3. A queue does that for you.`,`Store the number of moves next to each square in the queue.`,`Mark a square as seen when you add it, not when you take it out.`],solution:{javascript:`function craterPath(grid) {
  const rows = grid.length
  const cols = grid[0].length
  if (grid[0][0] === 1) return -1
  const queue = [[0, 0, 0]]
  const seen = new Set(['0,0'])
  for (let i = 0; i < queue.length; i++) {
    const [r, c, moves] = queue[i]
    if (r === rows - 1 && c === cols - 1) return moves
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = r + dr
      const b = c + dc
      const key = \`\${a},\${b}\`
      if (a < 0 || b < 0 || a >= rows || b >= cols || grid[a][b] === 1 || seen.has(key)) continue
      seen.add(key)
      queue.push([a, b, moves + 1])
    }
  }
  return -1
}
`,python:`from collections import deque

def crater_path(grid):
    rows, cols = len(grid), len(grid[0])
    if grid[0][0] == 1:
        return -1
    queue = deque([(0, 0, 0)])
    seen = {(0, 0)}
    while queue:
        r, c, moves = queue.popleft()
        if r == rows - 1 and c == cols - 1:
            return moves
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            a, b = r + dr, c + dc
            if not (0 <= a < rows and 0 <= b < cols):
                continue
            if grid[a][b] == 1 or (a, b) in seen:
                continue
            seen.add((a, b))
            queue.append((a, b, moves + 1))
    return -1
`},explanation:`Breadth-first search reaches squares in order of distance, so the first time it takes the goal out of the queue, that count is the smallest. Each square enters the queue at most once.`,complexity:{time:`O(rows * cols)`,space:`O(rows * cols)`}},{id:`dead-reckoning`,title:`Dead Reckoning`,difficulty:`easy`,pattern:`Simulation`,topic:`physics-mechanics`,tags:[`odometry`,`math`],prompt:"With no GPS on Mars, a rover works out where it is from its own wheels. Each leg is `[dx, dy, wheel_slip]`: how far the wheels say it moved, and how much they slipped, in percent (0 to 100).\n\nReal distance is the wheel distance times `(100 - wheel_slip) / 100`. Return the final `[x, y]`, starting from `[0, 0]`.",examples:[{input:`legs = [[10, 0, 0], [0, 10, 50]]`,output:`[10.0, 5.0]`,explain:`10 east, then half of 10 north.`},{input:`legs = [[4, -8, 25]]`,output:`[3.0, -6.0]`,explain:`75 percent of each.`}],constraints:[`0 <= legs.length <= 10^4`,`0 <= wheel_slip <= 100`],function:{javascript:`deadReckoning`,python:`dead_reckoning`},params:[`legs`],starter:{javascript:`function deadReckoning(legs) {
  // your code here
}
`,python:`def dead_reckoning(legs):
    # your code here
    pass
`},tests:[{args:[[[10,0,0],[0,10,50]]],expected:[10,5]},{args:[[[4,-8,25]]],expected:[3,-6]},{args:[[]],expected:[0,0],hidden:!0},{args:[[[100,100,100]]],expected:[0,0],hidden:!0},{args:[[[10,10,10],[-10,-10,10]]],expected:[0,0],hidden:!0},{args:[[[3,0,20],[3,0,40],[0,5,0]]],expected:[4.2,5],hidden:!0}],hints:[`Work out the grip for each leg first: 25 percent slip means 75 percent of the distance counts.`,`Apply the same grip to both dx and dy.`],solution:{javascript:`function deadReckoning(legs) {
  let x = 0
  let y = 0
  for (const [dx, dy, slip] of legs) {
    const grip = (100 - slip) / 100
    x += dx * grip
    y += dy * grip
  }
  return [x, y]
}
`,python:`def dead_reckoning(legs):
    x = y = 0
    for dx, dy, slip in legs:
        grip = (100 - slip) / 100
        x += dx * grip
        y += dy * grip
    return [x, y]
`},explanation:`Add up each leg after scaling it by its grip. Small errors add up over a long drive, which is why real rovers also check their position with cameras.`,complexity:{time:`O(n)`,space:`O(1)`},compare:`float`}],we={set:P,title:F,description:I,order:5,challenges:L},Te=e({challenges:()=>B,default:()=>Ee,set:()=>R,title:()=>z}),R=`sliding-window`,z=`Sliding window`,B=[{id:`best-time-buy-sell-stock`,title:`Best Time to Buy and Sell Stock`,difficulty:`easy`,pattern:`Running minimum window`,topic:`swe-sliding-window`,tags:[`array`,`sliding window`,`greedy`],prompt:"You are given `prices`, where `prices[i]` is a stock's price on day `i`. Choose one day to buy and a later day to sell. Return the largest profit you can make, or `0` if no trade makes money.",examples:[{input:`prices = [7, 1, 5, 3, 6, 4]`,output:`5`,explain:`Buy on day 1 at 1 and sell on day 4 at 6.`},{input:`prices = [7, 6, 4, 3, 1]`,output:`0`,explain:`Prices only fall, so do not trade.`}],constraints:[`1 <= prices.length <= 10^5`,`0 <= prices[i] <= 10^4`],function:{javascript:`maxProfit`,python:`max_profit`},params:[`prices`],starter:{javascript:`function maxProfit(prices) {
  // your code here
}
`,python:`def max_profit(prices):
    # your code here
    pass
`},tests:[{args:[[7,1,5,3,6,4]],expected:5},{args:[[7,6,4,3,1]],expected:0},{args:[[5]],expected:0},{args:[[2,4,1]],expected:2,hidden:!0},{args:[[3,3,3]],expected:0,hidden:!0},{args:[[2,1,2,1,0,1,2]],expected:2,hidden:!0},{args:[[1,2,3,4,5]],expected:4,hidden:!0},{args:[[9,2,8,1,5]],expected:6,hidden:!0}],compare:`exact`,hints:[`For a fixed sell day, which buy day is best?`,`Keep the lowest price seen so far as you scan from left to right.`,`On each day, the best profit from selling today is price - lowest. Track the maximum.`],solution:{javascript:`function maxProfit(prices) {
  let lowest = Infinity
  let best = 0
  for (const p of prices) {
    lowest = Math.min(lowest, p)
    best = Math.max(best, p - lowest)
  }
  return best
}
`,python:`def max_profit(prices):
    lowest = float("inf")
    best = 0
    for p in prices:
        lowest = min(lowest, p)
        best = max(best, p - lowest)
    return best
`},explanation:`The best buy day for any sell day is the cheapest earlier day, so one pass keeps the running minimum and the best price - minimum. Updating the minimum before computing the profit is safe: it only adds a same-day profit of 0.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`longest-substring-no-repeat`,title:`Longest Substring Without Repeats`,difficulty:`medium`,pattern:`Variable window with a hash map`,topic:`swe-sliding-window`,tags:[`string`,`sliding window`,`hash map`],prompt:"Given a string `s`, return the length of the longest substring (a contiguous run of characters) in which no character appears more than once. Spaces and symbols count as characters.",examples:[{input:`s = "abcabcbb"`,output:`3`,explain:`"abc" is the longest run with no repeats.`},{input:`s = "pwwkew"`,output:`3`,explain:`"wke". "pwke" is not contiguous.`}],constraints:[`0 <= s.length <= 5 * 10^4`,`s contains printable ASCII characters`],function:{javascript:`longestUniqueSubstring`,python:`longest_unique_substring`},params:[`s`],starter:{javascript:`function longestUniqueSubstring(s) {
  // your code here
}
`,python:`def longest_unique_substring(s):
    # your code here
    pass
`},tests:[{args:[`abcabcbb`],expected:3},{args:[`bbbbb`],expected:1},{args:[`pwwkew`],expected:3},{args:[``],expected:0,hidden:!0},{args:[` `],expected:1,hidden:!0},{args:[`abba`],expected:2,hidden:!0},{args:[`dvdf`],expected:3,hidden:!0},{args:[`tmmzuxt`],expected:5,hidden:!0}],compare:`exact`,hints:[`Use a window s[left..right] that never contains a repeat, and grow it one character at a time.`,`When the new character is already in the window, move left forward until it is not.`,`Faster: remember each character's last index and jump left to max(left, last + 1) in one step.`],solution:{javascript:`function longestUniqueSubstring(s) {
  const last = new Map()
  let left = 0
  let best = 0
  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    if (last.has(ch)) left = Math.max(left, last.get(ch) + 1)
    last.set(ch, right)
    best = Math.max(best, right - left + 1)
  }
  return best
}
`,python:`def longest_unique_substring(s):
    last = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last:
            left = max(left, last[ch] + 1)
        last[ch] = right
        best = max(best, right - left + 1)
    return best
`},explanation:`The window holds no repeats. When the new character was last seen inside the window, left jumps just past that position; max stops left from moving backward when the last sighting is already outside the window (as in "abba"). Every step records the current window length.`,complexity:{time:`O(n)`,space:`O(m), where m is the number of distinct characters`}},{id:`max-sum-subarray-k`,title:`Maximum Sum of k Consecutive Items`,difficulty:`easy`,pattern:`Fixed-size window`,topic:`swe-sliding-window`,tags:[`array`,`sliding window`],prompt:"Given an integer array `nums` and an integer `k`, return the largest sum of any `k` consecutive items. Values may be negative.",examples:[{input:`nums = [2, 1, 5, 1, 3, 2], k = 3`,output:`9`,explain:`5 + 1 + 3 = 9`},{input:`nums = [-1, -2, -3, -4], k = 2`,output:`-3`,explain:`-1 + -2 is the least negative pair.`}],constraints:[`1 <= k <= nums.length <= 10^5`,`-10^4 <= nums[i] <= 10^4`],function:{javascript:`maxWindowSum`,python:`max_window_sum`},params:[`nums`,`k`],starter:{javascript:`function maxWindowSum(nums, k) {
  // your code here
}
`,python:`def max_window_sum(nums, k):
    # your code here
    pass
`},tests:[{args:[[2,1,5,1,3,2],3],expected:9},{args:[[2,3,4,1,5],2],expected:7},{args:[[5],1],expected:5},{args:[[-1,-2,-3,-4],2],expected:-3,hidden:!0},{args:[[4,-1,2,1,-5],4],expected:6,hidden:!0},{args:[[1,1,1,1,1],5],expected:5,hidden:!0},{args:[[3,-10,5,6,-2,7],3],expected:11,hidden:!0}],compare:`exact`,hints:[`Recomputing every window from scratch is O(n k). Neighboring windows share k - 1 items.`,`Sum the first k items, then slide: add nums[right] and subtract nums[right - k].`,`Start the best value from the first window's sum, not 0, because all the sums might be negative.`],solution:{javascript:`function maxWindowSum(nums, k) {
  let window = 0
  for (let i = 0; i < k; i++) window += nums[i]
  let best = window
  for (let right = k; right < nums.length; right++) {
    window += nums[right] - nums[right - k]
    best = Math.max(best, window)
  }
  return best
}
`,python:`def max_window_sum(nums, k):
    window = sum(nums[:k])
    best = window
    for right in range(k, len(nums)):
        window += nums[right] - nums[right - k]
        best = max(best, window)
    return best
`},explanation:`Build the first window, then slide it one step at a time, adding the entering item and subtracting the one that leaves. Starting best at the first window's sum handles all-negative input.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`min-size-subarray-sum`,title:`Shortest Subarray Reaching a Sum`,difficulty:`medium`,pattern:`Variable window, shortest valid`,topic:`swe-sliding-window`,tags:[`array`,`sliding window`],prompt:"Given a positive integer `target` and an array of positive integers `nums`, return the length of the shortest contiguous subarray whose sum is at least `target`. If no such subarray exists, return `0`.",examples:[{input:`target = 7, nums = [2, 3, 1, 2, 4, 3]`,output:`2`,explain:`[4, 3] sums to 7.`},{input:`target = 11, nums = [1, 1, 1, 1, 1, 1, 1, 1]`,output:`0`,explain:`The whole array only sums to 8.`}],constraints:[`1 <= target <= 10^9`,`1 <= nums.length <= 10^5`,`1 <= nums[i] <= 10^4`],function:{javascript:`minSubarrayLen`,python:`min_subarray_len`},params:[`target`,`nums`],starter:{javascript:`function minSubarrayLen(target, nums) {
  // your code here
}
`,python:`def min_subarray_len(target, nums):
    # your code here
    pass
`},tests:[{args:[7,[2,3,1,2,4,3]],expected:2},{args:[4,[1,4,4]],expected:1},{args:[11,[1,1,1,1,1,1,1,1]],expected:0},{args:[5,[5]],expected:1,hidden:!0},{args:[11,[1,2,3,4,5]],expected:3,hidden:!0},{args:[15,[1,2,3,4,5]],expected:5,hidden:!0},{args:[6,[10,2,3]],expected:1,hidden:!0}],compare:`exact`,hints:[`All numbers are positive, so growing a window raises its sum and shrinking lowers it.`,`Grow the window on the right. As soon as the sum reaches the target, try shrinking it from the left.`,`Record the length inside a while loop that shrinks as long as the window stays valid.`],solution:{javascript:`function minSubarrayLen(target, nums) {
  let left = 0
  let window = 0
  let best = Infinity
  for (let right = 0; right < nums.length; right++) {
    window += nums[right]
    while (window >= target) {
      best = Math.min(best, right - left + 1)
      window -= nums[left]
      left++
    }
  }
  return best === Infinity ? 0 : best
}
`,python:`def min_subarray_len(target, nums):
    left = 0
    window = 0
    best = float("inf")
    for right, x in enumerate(nums):
        window += x
        while window >= target:
            best = min(best, right - left + 1)
            window -= nums[left]
            left += 1
    return 0 if best == float("inf") else best
`},explanation:`A shortest-valid window: grow until the sum reaches the target, then record and shrink while it stays valid, since each shrink is a shorter valid window. Each index enters and leaves once, so the nested loop is O(n) overall. Positivity is what makes the rule monotonic.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`longest-repeating-replacement`,title:`Longest Repeating Character Replacement`,difficulty:`medium`,pattern:`Variable window with counts`,topic:`swe-sliding-window`,tags:[`string`,`sliding window`,`hash map`],prompt:"You are given a string `s` of uppercase English letters and an integer `k`. You may change at most `k` characters of `s` into any other uppercase letter.\n\nReturn the length of the longest substring that can be made of one repeated letter after those changes.",examples:[{input:`s = "ABAB", k = 2`,output:`4`,explain:`Change both As (or both Bs).`},{input:`s = "AABABBA", k = 1`,output:`4`,explain:`Change the B in "AABA" to get "AAAA".`}],constraints:[`1 <= s.length <= 10^5`,`s contains uppercase English letters`,`0 <= k <= s.length`],function:{javascript:`longestReplacement`,python:`longest_replacement`},params:[`s`,`k`],starter:{javascript:`function longestReplacement(s, k) {
  // your code here
}
`,python:`def longest_replacement(s, k):
    # your code here
    pass
`},tests:[{args:[`ABAB`,2],expected:4},{args:[`AABABBA`,1],expected:4},{args:[`A`,0],expected:1},{args:[`AAAA`,0],expected:4,hidden:!0},{args:[`ABCDE`,1],expected:2,hidden:!0},{args:[`ABBB`,2],expected:4,hidden:!0},{args:[`BAAAB`,2],expected:5,hidden:!0},{args:[`ABCABCAB`,0],expected:1,hidden:!0}],compare:`exact`,hints:[`To make a window one letter, keep its most frequent letter and change the rest.`,`So a window needs (length - count of its most frequent letter) changes, and it is valid when that is at most k.`,`Grow on the right, update the counts, shrink from the left while invalid, and record the length after shrinking.`],solution:{javascript:`function longestReplacement(s, k) {
  const counts = new Map()
  let left = 0
  let best = 0
  for (let right = 0; right < s.length; right++) {
    counts.set(s[right], (counts.get(s[right]) ?? 0) + 1)
    while (right - left + 1 - Math.max(...counts.values()) > k) {
      counts.set(s[left], counts.get(s[left]) - 1)
      left++
    }
    best = Math.max(best, right - left + 1)
  }
  return best
}
`,python:`def longest_replacement(s, k):
    counts = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        while (right - left + 1) - max(counts.values()) > k:
            counts[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`},explanation:`A window needs length - max count changes, so it is valid when that is at most k. This is a longest-valid window: grow, shrink while invalid, then record. Finding the max count scans at most 26 letters, so the total is O(26 n). Keeping a never-decreasing max count avoids the scan, but the simple version is clearer.`,complexity:{time:`O(n), with a factor of up to 26 for the max count`,space:`O(1), at most 26 keys`}},{id:`minimum-window-substring`,title:`Minimum Window Substring`,difficulty:`hard`,pattern:`Variable window with a "still missing" counter`,topic:`swe-sliding-window`,tags:[`string`,`sliding window`,`hash map`],prompt:"Given strings `s` and `t`, return the shortest contiguous substring of `s` that contains every character of `t`, counting repeats: if `t` has two `a`s, the window needs at least two `a`s. Letters are case-sensitive.\n\nIf no window works, return the empty string. If several shortest windows exist, return the one that starts first. Aim for O(len(s) + len(t)).",examples:[{input:`s = "XAYBZCAB", t = "ABC"`,output:`"CAB"`,explain:`"BZCA" also works, but "CAB" is shorter.`},{input:`s = "xbayab", t = "ab"`,output:`"ba"`,explain:`"ba" and "ab" are both length 2; "ba" starts first.`},{input:`s = "a", t = "aa"`,output:`""`,explain:`t needs two a characters but s has only one.`}],constraints:[`1 <= s.length, t.length <= 10^5`,`s and t contain English letters`],function:{javascript:`minWindow`,python:`min_window`},params:[`s`,`t`],starter:{javascript:`function minWindow(s, t) {
  // your code here
}
`,python:`def min_window(s, t):
    # your code here
    pass
`},tests:[{args:[`XAYBZCAB`,`ABC`],expected:`CAB`},{args:[`xbayab`,`ab`],expected:`ba`},{args:[`a`,`aa`],expected:``},{args:[`a`,`a`],expected:`a`,hidden:!0},{args:[`ab`,`b`],expected:`b`,hidden:!0},{args:[`thisisatest`,`tist`],expected:`isatest`,hidden:!0},{args:[`aA`,`A`],expected:`A`,hidden:!0},{args:[`bba`,`ab`],expected:`ba`,hidden:!0},{args:[`aaflslflsldkalskaaa`,`aaa`],expected:`aaa`,hidden:!0},{args:[`abc`,`d`],expected:``,hidden:!0}],compare:`exact`,hints:["Grow the window by moving `right`. Once it contains everything in `t`, shrink it from `left` for as long as it stays valid, recording each valid window.","Keep a count of how many of each character you still need, plus one number `missing`: how many characters of `t` the window does not cover yet. The window is valid when `missing == 0`.","When a character enters, it reduces `missing` only if it was still needed (its count was above 0). When a character leaves, it increases `missing` only if its count goes back above 0."],solution:{javascript:`function minWindow(s, t) {
  if (t.length > s.length) return ''
  const need = new Map() // how many of each character the window still needs (can go negative)
  for (const ch of t) need.set(ch, (need.get(ch) ?? 0) + 1)
  let missing = t.length
  let bestStart = 0
  let bestLen = Infinity
  let left = 0
  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    if ((need.get(ch) ?? 0) > 0) missing--
    need.set(ch, (need.get(ch) ?? 0) - 1)
    while (missing === 0) {
      if (right - left + 1 < bestLen) {
        bestStart = left
        bestLen = right - left + 1
      }
      const out = s[left]
      need.set(out, need.get(out) + 1)
      if (need.get(out) > 0) missing++
      left++
    }
  }
  return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen)
}
`,python:`from collections import Counter


def min_window(s, t):
    if len(t) > len(s):
        return ""
    need = Counter(t)          # how many of each character the window still needs (can go negative)
    missing = len(t)
    best_start, best_len = 0, float("inf")
    left = 0
    for right, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        while missing == 0:    # valid: record it, then try to shrink
            if right - left + 1 < best_len:
                best_start, best_len = left, right - left + 1
            need[s[left]] += 1
            if need[s[left]] > 0:
                missing += 1
            left += 1
    return "" if best_len == float("inf") else s[best_start:best_start + best_len]
`},explanation:`The right pointer adds characters until the window covers t; the left pointer then removes characters while the window stays valid, so every right end is paired with its shortest valid window. need[ch] going negative records surplus copies, and the single missing counter makes the validity check O(1) instead of comparing two maps. Each pointer moves at most len(s) times. Updating only on a strictly shorter window keeps the earliest of several shortest windows.`,complexity:{time:`O(len(s) + len(t))`,space:`O(k) for k distinct characters`}}],Ee={set:R,title:z,challenges:B},De=e({challenges:()=>U,default:()=>Oe,set:()=>V,title:()=>H}),V=`stacks-queues`,H=`Stacks and queues`,U=[{id:`valid-parentheses`,title:`Valid Parentheses`,difficulty:`easy`,pattern:`Stack matching`,topic:`swe-stacks-queues`,tags:[`string`,`stack`],prompt:"Given a string `s` made only of the characters `()[]{}`, return `true` if every bracket is closed by the same type of bracket, in the correct nesting order, and `false` otherwise. An empty string is valid.",examples:[{input:`s = "{[()]}"`,output:`true`,explain:`Each closer matches the most recent unmatched opener.`},{input:`s = "([)]"`,output:`false`,explain:`The ) arrives while [ is still open.`}],constraints:[`0 <= s.length <= 10^4`,`s contains only ()[]{}`],function:{javascript:`isValid`,python:`is_valid`},params:[`s`],starter:{javascript:`function isValid(s) {
  // your code here
}
`,python:`def is_valid(s):
    # your code here
    pass
`},tests:[{args:[`()`],expected:!0},{args:[`()[]{}`],expected:!0},{args:[`(]`],expected:!1},{args:[`([)]`],expected:!1,hidden:!0},{args:[`{[]}`],expected:!0,hidden:!0},{args:[``],expected:!0,hidden:!0},{args:[`(((`],expected:!1,hidden:!0},{args:[`))`],expected:!1,hidden:!0},{args:[`([]{})`],expected:!0,hidden:!0}],compare:`exact`,hints:[`A closing bracket must match the most recent opening bracket that is still unmatched.`,`Push openers onto a stack. On a closer, the stack must be non-empty and its top must be the matching opener.`,`At the end, the string is valid only if the stack is empty.`],solution:{javascript:`function isValid(s) {
  const pairs = { ')': '(', ']': '[', '}': '{' }
  const stack = []
  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch)
    } else if (stack.length === 0 || stack.pop() !== pairs[ch]) {
      return false
    }
  }
  return stack.length === 0
}
`,python:`def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif not stack or stack.pop() != pairs[ch]:
            return False
    return not stack
`},explanation:`Push each opener. Each closer must find its matching opener on top of the stack; an empty stack or a different opener means invalid. Openers left over at the end were never closed.`,complexity:{time:`O(n)`,space:`O(n)`}},{id:`eval-rpn`,title:`Evaluate Reverse Polish Notation`,difficulty:`medium`,pattern:`Operand stack`,topic:`swe-stacks-queues`,tags:[`stack`,`math`],prompt:"Evaluate an arithmetic expression written in reverse Polish notation, where each operator follows its two operands. `tokens` is a list of strings; each one is an integer or one of `+`, `-`, `*`, `/`.\n\nDivision between integers truncates toward zero (so 7 / -2 is -3). The expression is always valid, never divides by zero, and every intermediate value fits in a 32-bit integer. Return the result as an integer.",examples:[{input:`tokens = ["2", "1", "+", "3", "*"]`,output:`9`,explain:`(2 + 1) * 3`},{input:`tokens = ["4", "13", "5", "/", "+"]`,output:`6`,explain:`4 + 13 / 5 = 4 + 2`}],constraints:[`1 <= tokens.length <= 10^4`,`Each token is an operator or an integer in [-200, 200]`],function:{javascript:`evalRPN`,python:`eval_rpn`},params:[`tokens`],starter:{javascript:`function evalRPN(tokens) {
  // your code here
}
`,python:`def eval_rpn(tokens):
    # your code here
    pass
`},tests:[{args:[[`2`,`1`,`+`,`3`,`*`]],expected:9},{args:[[`4`,`13`,`5`,`/`,`+`]],expected:6},{args:[[`10`,`6`,`9`,`3`,`+`,`-11`,`*`,`/`,`*`,`17`,`+`,`5`,`+`]],expected:22},{args:[[`7`]],expected:7,hidden:!0},{args:[[`7`,`-2`,`/`]],expected:-3,hidden:!0},{args:[[`3`,`4`,`-`]],expected:-1,hidden:!0},{args:[[`-7`,`2`,`/`]],expected:-3,hidden:!0},{args:[[`0`,`3`,`/`]],expected:0,hidden:!0}],compare:`exact`,hints:[`Push numbers onto a stack. An operator uses the two most recent numbers.`,`The first value you pop is the right operand: for 10 3 - you compute 10 - 3.`,`Truncate division toward zero: int(a / b) in Python, Math.trunc(a / b) in JavaScript. Python's // floors instead.`],solution:{javascript:`function evalRPN(tokens) {
  const stack = []
  for (const tok of tokens) {
    if (tok === '+' || tok === '-' || tok === '*' || tok === '/') {
      const b = stack.pop()
      const a = stack.pop()
      if (tok === '+') stack.push(a + b)
      else if (tok === '-') stack.push(a - b)
      else if (tok === '*') stack.push(a * b)
      else stack.push(Math.trunc(a / b))
    } else {
      stack.push(Number(tok))
    }
  }
  return stack[0]
}
`,python:`def eval_rpn(tokens):
    stack = []
    for tok in tokens:
        if tok in ("+", "-", "*", "/"):
            b = stack.pop()
            a = stack.pop()
            if tok == "+":
                stack.append(a + b)
            elif tok == "-":
                stack.append(a - b)
            elif tok == "*":
                stack.append(a * b)
            else:
                stack.append(int(a / b))
        else:
            stack.append(int(tok))
    return stack[0]
`},explanation:`Numbers wait on the stack until an operator consumes the two most recent ones and pushes the result. Pop the right operand first, and truncate division toward zero. A valid expression leaves exactly one value.`,complexity:{time:`O(n)`,space:`O(n)`}},{id:`daily-temperatures`,title:`Daily Temperatures`,difficulty:`medium`,pattern:`Monotonic stack`,topic:`swe-stacks-queues`,tags:[`array`,`stack`,`monotonic stack`],prompt:"Given a list of daily temperatures `temps`, return a list `answer` where `answer[i]` is the number of days after day `i` until a strictly warmer temperature. If no warmer day follows, `answer[i]` is `0`.\n\nAim for O(n).",examples:[{input:`temps = [73, 74, 75, 71, 69, 72, 76, 73]`,output:`[1, 1, 4, 2, 1, 1, 0, 0]`,explain:`Day 2 (75) waits until day 6 (76): 4 days.`},{input:`temps = [30, 60, 90]`,output:`[1, 1, 0]`,explain:`The last day never sees a warmer one.`}],constraints:[`1 <= temps.length <= 10^5`,`30 <= temps[i] <= 100`],function:{javascript:`dailyTemperatures`,python:`daily_temperatures`},params:[`temps`],starter:{javascript:`function dailyTemperatures(temps) {
  // your code here
}
`,python:`def daily_temperatures(temps):
    # your code here
    pass
`},tests:[{args:[[73,74,75,71,69,72,76,73]],expected:[1,1,4,2,1,1,0,0]},{args:[[30,40,50,60]],expected:[1,1,1,0]},{args:[[30,60,90]],expected:[1,1,0]},{args:[[50]],expected:[0],hidden:!0},{args:[[70,70,70]],expected:[0,0,0],hidden:!0},{args:[[90,80,70,100]],expected:[3,2,1,0],hidden:!0},{args:[[70,70,75]],expected:[2,1,0],hidden:!0},{args:[[55,38,53,81,61,93,97,32,43,78]],expected:[3,1,1,2,1,1,0,1,1,0],hidden:!0}],compare:`exact`,hints:[`Scanning forward from every day is O(n^2). Instead, let each new day answer the earlier days that were waiting for it.`,`Keep a stack of indexes of days that have not found a warmer day yet.`,`For each day i, pop every index j whose temperature is strictly lower and set answer[j] = i - j. Then push i.`],solution:{javascript:`function dailyTemperatures(temps) {
  const answer = new Array(temps.length).fill(0)
  const stack = []
  for (let i = 0; i < temps.length; i++) {
    while (stack.length > 0 && temps[stack[stack.length - 1]] < temps[i]) {
      const j = stack.pop()
      answer[j] = i - j
    }
    stack.push(i)
  }
  return answer
}
`,python:`def daily_temperatures(temps):
    answer = [0] * len(temps)
    stack = []
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)
    return answer
`},explanation:`The stack holds indexes of days still waiting, with temperatures that never increase from bottom to top. A warmer day pops and answers every cooler day on top. Each index is pushed and popped once, so the total work is linear. The strict < keeps equal temperatures waiting.`,complexity:{time:`O(n)`,space:`O(n)`}},{id:`min-stack-ops`,title:`Min Stack (Operations List)`,difficulty:`medium`,pattern:`Stack with running minimum`,topic:`swe-stacks-queues`,tags:[`stack`,`design`],prompt:'Design a stack that can also report its smallest item in O(1). To keep it testable, write one function that receives a list of operations and replays them on a single stack:\n\n- `["push", x]` pushes the integer `x`.\n- `["pop"]` removes the top item.\n- `["top"]` reads the top item.\n- `["getMin"]` reads the smallest item currently in the stack.\n\nReturn a list with the result of every `top` and `getMin`, in order; `push` and `pop` produce no output. Each operation must take O(1) time. `pop`, `top` and `getMin` are only called when the stack is not empty.',examples:[{input:`ops = [["push", -2], ["push", 0], ["push", -3], ["getMin"], ["pop"], ["top"], ["getMin"]]`,output:`[-3, 0, -2]`,explain:`After popping -3, the top is 0 and the minimum is back to -2.`},{input:`ops = [["push", 1], ["top"], ["getMin"]]`,output:`[1, 1]`,explain:`One item is both the top and the minimum.`}],constraints:[`0 <= ops.length <= 10^4`,`-2^31 <= x <= 2^31 - 1`],function:{javascript:`minStackOps`,python:`min_stack_ops`},params:[`ops`],starter:{javascript:`function minStackOps(ops) {
  const out = []
  for (const op of ops) {
    // op[0] is "push", "pop", "top" or "getMin"; op[1] is the value for push
  }
  return out
}
`,python:`def min_stack_ops(ops):
    out = []
    for op in ops:
        # op[0] is "push", "pop", "top" or "getMin"; op[1] is the value for push
        pass
    return out
`},tests:[{args:[[[`push`,-2],[`push`,0],[`push`,-3],[`getMin`],[`pop`],[`top`],[`getMin`]]],expected:[-3,0,-2]},{args:[[[`push`,1],[`top`],[`getMin`]]],expected:[1,1]},{args:[[[`push`,2],[`push`,2],[`push`,1],[`pop`],[`getMin`],[`pop`],[`getMin`]]],expected:[2,2]},{args:[[]],expected:[],hidden:!0},{args:[[[`push`,5],[`push`,3],[`push`,7],[`getMin`],[`pop`],[`getMin`],[`pop`],[`getMin`],[`top`]]],expected:[3,3,5,5],hidden:!0},{args:[[[`push`,3],[`push`,1],[`push`,1],[`pop`],[`getMin`]]],expected:[1],hidden:!0},{args:[[[`push`,0],[`push`,-1],[`pop`],[`getMin`],[`push`,-5],[`getMin`],[`top`]]],expected:[0,-5,-5],hidden:!0}],compare:`exact`,hints:[`One min variable is not enough: when the minimum is popped, you would have to rescan the stack.`,`Store the minimum at every height: push (value, min(value, previous minimum)).`,`If you use a separate min stack instead, push onto it when the value is <= its top, so repeated minimums survive a pop.`],solution:{javascript:`function minStackOps(ops) {
  const stack = []
  const out = []
  for (const op of ops) {
    if (op[0] === 'push') {
      const x = op[1]
      const min = stack.length === 0 ? x : Math.min(x, stack[stack.length - 1][1])
      stack.push([x, min])
    } else if (op[0] === 'pop') {
      stack.pop()
    } else if (op[0] === 'top') {
      out.push(stack[stack.length - 1][0])
    } else {
      out.push(stack[stack.length - 1][1])
    }
  }
  return out
}
`,python:`def min_stack_ops(ops):
    stack = []
    out = []
    for op in ops:
        if op[0] == "push":
            x = op[1]
            current = x if not stack else min(x, stack[-1][1])
            stack.append((x, current))
        elif op[0] == "pop":
            stack.pop()
        elif op[0] == "top":
            out.append(stack[-1][0])
        else:
            out.append(stack[-1][1])
    return out
`},explanation:`Each entry stores its value and the minimum of the stack at that height, so popping automatically restores the previous minimum. Every operation touches only the top entry. The operations list simply replays the calls a user would make on a MinStack object.`,complexity:{time:`O(1) per operation`,space:`O(n)`}},{id:`queue-two-stacks`,title:`Queue From Two Stacks`,difficulty:`easy`,pattern:`Two stacks, amortized transfer`,topic:`swe-stacks-queues`,tags:[`stack`,`queue`,`design`],prompt:'Implement a first-in, first-out queue using only two stacks. Use only stack operations on them: push to the top, pop from the top, look at the top, and check the size.\n\nTo keep it testable, write one function that receives a list of operations and replays them on a single queue:\n\n- `["push", x]` adds `x` to the back.\n- `["pop"]` removes and returns the front item.\n- `["peek"]` returns the front item without removing it.\n- `["empty"]` returns whether the queue is empty.\n\nReturn a list with the result of every `pop`, `peek` and `empty`, in order. `pop` and `peek` are only called on a non-empty queue. Aim for O(1) amortized time per operation.',examples:[{input:`ops = [["push", 1], ["push", 2], ["peek"], ["pop"], ["empty"]]`,output:`[1, 1, false]`,explain:`1 is at the front; after removing it, 2 is still queued.`},{input:`ops = [["empty"]]`,output:`[true]`,explain:`Nothing has been pushed.`}],constraints:[`0 <= ops.length <= 10^4`,`1 <= x <= 10^9`],function:{javascript:`queueOps`,python:`queue_ops`},params:[`ops`],starter:{javascript:`function queueOps(ops) {
  const inbox = []
  const outbox = []
  const out = []
  for (const op of ops) {
    // op[0] is "push", "pop", "peek" or "empty"
  }
  return out
}
`,python:`def queue_ops(ops):
    inbox, outbox = [], []
    out = []
    for op in ops:
        # op[0] is "push", "pop", "peek" or "empty"
        pass
    return out
`},tests:[{args:[[[`push`,1],[`push`,2],[`peek`],[`pop`],[`empty`]]],expected:[1,1,!1]},{args:[[[`empty`]]],expected:[!0]},{args:[[[`push`,1],[`push`,2],[`pop`],[`push`,3],[`pop`],[`pop`],[`empty`]]],expected:[1,2,3,!0]},{args:[[[`push`,5],[`peek`],[`push`,6],[`push`,7],[`pop`],[`peek`],[`pop`],[`pop`],[`empty`]]],expected:[5,5,6,6,7,!0],hidden:!0},{args:[[[`push`,4],[`pop`],[`push`,9],[`peek`],[`empty`]]],expected:[4,9,!1],hidden:!0},{args:[[]],expected:[],hidden:!0}],compare:`exact`,hints:[`Push new items onto an inbox stack. Popping from the inbox would return the newest item, so you need to reverse the order.`,`Moving every item from inbox to outbox reverses them, putting the oldest on top of outbox.`,`Only move items when outbox is empty; otherwise newer items would land on top of older ones.`],solution:{javascript:`function queueOps(ops) {
  const inbox = []
  const outbox = []
  const out = []
  const refill = () => {
    if (outbox.length === 0) {
      while (inbox.length > 0) outbox.push(inbox.pop())
    }
  }
  for (const op of ops) {
    if (op[0] === 'push') {
      inbox.push(op[1])
    } else if (op[0] === 'pop') {
      refill()
      out.push(outbox.pop())
    } else if (op[0] === 'peek') {
      refill()
      out.push(outbox[outbox.length - 1])
    } else {
      out.push(inbox.length === 0 && outbox.length === 0)
    }
  }
  return out
}
`,python:`def queue_ops(ops):
    inbox, outbox = [], []
    out = []

    def refill():
        if not outbox:
            while inbox:
                outbox.append(inbox.pop())

    for op in ops:
        if op[0] == "push":
            inbox.append(op[1])
        elif op[0] == "pop":
            refill()
            out.append(outbox.pop())
        elif op[0] == "peek":
            refill()
            out.append(outbox[-1])
        else:
            out.append(not inbox and not outbox)
    return out
`},explanation:`New items go onto the inbox. When the outbox runs dry, moving the inbox over reverses it, so the oldest item ends on top of the outbox. Each item is moved at most once, which makes every operation O(1) amortized even though one refill can move many items.`,complexity:{time:`O(1) amortized per operation`,space:`O(n)`}},{id:`largest-rectangle-histogram`,title:`Largest Rectangle in a Histogram`,difficulty:`hard`,pattern:`Monotonic stack (previous and next smaller bar)`,topic:`swe-advanced-structures`,tags:[`array`,`stack`,`monotonic stack`],prompt:`Bars of width 1 stand side by side, with heights given by \`heights\`. Return the area of the largest rectangle that fits entirely inside the bars. The rectangle covers a run of whole bars and cannot be taller than the shortest bar it covers.

Checking every pair of start and end bars is O(n^2). Aim for O(n).`,examples:[{input:`heights = [2, 4, 3, 4, 1]`,output:`9`,explain:`Height 3 across the bars 4, 3, 4 gives 9.`},{input:`heights = [6, 2, 5, 4, 5, 1, 6]`,output:`12`,explain:`Height 4 across 5, 4, 5 gives 12.`}],constraints:[`1 <= heights.length <= 10^5`,`0 <= heights[i] <= 10^4`],function:{javascript:`largestRectangle`,python:`largest_rectangle`},params:[`heights`],starter:{javascript:`function largestRectangle(heights) {
  // your code here
}
`,python:`def largest_rectangle(heights):
    # your code here
    pass
`},tests:[{args:[[2,4,3,4,1]],expected:9},{args:[[6,2,5,4,5,1,6]],expected:12},{args:[[5]],expected:5,hidden:!0},{args:[[1,1,1,1]],expected:4,hidden:!0},{args:[[1,2,3,4,5]],expected:9,hidden:!0},{args:[[5,4,3,2,1]],expected:9,hidden:!0},{args:[[0,0]],expected:0,hidden:!0},{args:[[2,0,2]],expected:2,hidden:!0},{args:[[3,3,1,3,3,3]],expected:9,hidden:!0},{args:[[9,5,11,3,0,5,10,8,10,9,5,9,12,9,10,10,2,6,11,6,9,10,9,10,2]],expected:55,hidden:!0}],compare:`exact`,hints:[`For each bar, the widest rectangle at exactly that bar's height stretches left and right until it meets a shorter bar. So you need the previous smaller and next smaller bar for every index.`,`Keep a stack of indexes whose heights increase from bottom to top. When a bar is not taller than the bar on top, that top bar has found its next smaller bar: pop it and compute its rectangle.`,"After popping index j, the new top of the stack is its previous smaller bar, so the width is `i - stack_top - 1` (or `i` if the stack is empty). Append a height of 0 at the end to flush the stack."],solution:{javascript:`function largestRectangle(heights) {
  const stack = [] // indexes, heights increasing from bottom to top
  let best = 0
  for (let i = 0; i <= heights.length; i++) {
    const h = i === heights.length ? 0 : heights[i] // the final 0 flushes the stack
    while (stack.length > 0 && heights[stack[stack.length - 1]] >= h) {
      const height = heights[stack.pop()]
      const left = stack.length > 0 ? stack[stack.length - 1] + 1 : 0 // first bar it can cover
      best = Math.max(best, height * (i - left))
    }
    stack.push(i)
  }
  return best
}
`,python:`def largest_rectangle(heights):
    stack = []                          # indexes, heights increasing from bottom to top
    best = 0
    for i in range(len(heights) + 1):
        h = heights[i] if i < len(heights) else 0     # the final 0 flushes the stack
        while stack and heights[stack[-1]] >= h:
            height = heights[stack.pop()]
            left = stack[-1] + 1 if stack else 0      # first bar it can cover
            best = max(best, height * (i - left))
        stack.append(i)
    return best
`},explanation:`The best rectangle uses the full height of its shortest bar and extends until a shorter bar blocks it on each side. An increasing stack finds both blockers at once: the bar that pops index j is its next smaller bar, and the index beneath j on the stack is its previous smaller bar. Every index is pushed and popped once, so the whole scan is O(n). Popping on >= means equal heights are measured by the last of them, which still sees the full width.`,complexity:{time:`O(n)`,space:`O(n)`}}],Oe={set:V,title:H,challenges:U},ke=e({challenges:()=>K,default:()=>Ae,set:()=>W,title:()=>G}),W=`trees`,G=`Binary trees`,K=[{id:`maximum-depth-of-binary-tree`,title:`Maximum Depth of a Binary Tree`,difficulty:`easy`,pattern:`Tree recursion`,topic:`swe-trees`,tags:[`tree`,`recursion`,`dfs`],prompt:"Given the `root` of a binary tree, return its maximum depth: the number of nodes on the longest path from the root down to a leaf. An empty tree has depth 0 and a single node has depth 1.\n\nTrees in the tests are written as level-order arrays, with `null` for a missing child (for example `[3, 9, 20, null, null, 15, 7]`). Your function receives a real `TreeNode` (with `val`, `left` and `right`), or `None`/`null` for an empty tree.",examples:[{input:`root = [3, 9, 20, null, null, 15, 7]`,output:`3`,explain:`The longest paths are 3 -> 20 -> 15 and 3 -> 20 -> 7.`},{input:`root = [1, null, 2]`,output:`2`}],constraints:[`0 <= number of nodes <= 10^4`,`-100 <= node value <= 100`],function:{javascript:`maxDepth`,python:`max_depth`},params:[`root`],argTypes:[`tree`],starter:{javascript:`function maxDepth(root) {
  // root is a TreeNode (val, left, right) or null
}
`,python:`def max_depth(root):
    # root is a TreeNode (val, left, right) or None
    pass
`},tests:[{args:[[3,9,20,null,null,15,7]],expected:3},{args:[[1,null,2]],expected:2},{args:[[]],expected:0},{args:[[0]],expected:1,hidden:!0},{args:[[1,2,3,4,null,null,5,6]],expected:4,hidden:!0},{args:[[1,2,null,3,null,4,null,5]],expected:5,hidden:!0},{args:[[1,null,2,null,3]],expected:3,hidden:!0}],compare:`exact`,hints:[`What is the depth of an empty tree? Of a tree whose two subtrees have depths 2 and 5?`,`Recurse: the answer for a node is 1 plus the larger of the answers for its left and right subtrees.`,`Alternatively, run BFS level by level and count the levels.`],solution:{javascript:`function maxDepth(root) {
  if (!root) return 0
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right))
}
`,python:`def max_depth(root):
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))
`},explanation:`An empty tree has depth 0. Otherwise the deepest path goes through the root and then down the deeper of the two subtrees, so the depth is 1 plus the maximum of the two subtree depths. Each node is visited once.`,complexity:{time:`O(n)`,space:`O(h) for the call stack, where h is the height`}},{id:`invert-binary-tree`,title:`Invert a Binary Tree`,difficulty:`easy`,pattern:`Tree recursion`,topic:`swe-trees`,tags:[`tree`,`recursion`],prompt:"Given the `root` of a binary tree, turn it into its mirror image: at every node, the left and right subtrees trade places. Return the root of the inverted tree.\n\nTrees in the tests are written as level-order arrays, with `null` for a missing child (for example `[3, 9, 20, null, null, 15, 7]`). Your function receives a real `TreeNode` (with `val`, `left` and `right`), or `None`/`null` for an empty tree. Return a `TreeNode` (or `None`/`null` for an empty tree); it is converted back to a level-order array for checking.",examples:[{input:`root = [4, 2, 7, 1, 3, 6, 9]`,output:`[4, 7, 2, 9, 6, 3, 1]`},{input:`root = [1, 2]`,output:`[1, null, 2]`,explain:`The left child 2 becomes a right child.`}],constraints:[`0 <= number of nodes <= 100`,`-100 <= node value <= 100`],function:{javascript:`invertTree`,python:`invert_tree`},params:[`root`],argTypes:[`tree`],returnType:`tree`,starter:{javascript:`function invertTree(root) {
  // root is a TreeNode (val, left, right) or null
}
`,python:`def invert_tree(root):
    # root is a TreeNode (val, left, right) or None
    pass
`},tests:[{args:[[4,2,7,1,3,6,9]],expected:[4,7,2,9,6,3,1]},{args:[[2,1,3]],expected:[2,3,1]},{args:[[]],expected:[]},{args:[[1]],expected:[1],hidden:!0},{args:[[1,2]],expected:[1,null,2],hidden:!0},{args:[[1,2,3,4,5]],expected:[1,3,2,null,null,5,4],hidden:!0},{args:[[5,3,8,1,4,7,9]],expected:[5,8,3,9,7,4,1],hidden:!0}],compare:`exact`,hints:[`Inverting a tree means inverting both subtrees and then swapping them.`,"Be careful not to overwrite `left` before you have used its old value: compute both inverted subtrees first, or swap with a temporary variable.",`Return the same root node you were given; an empty tree stays empty.`],solution:{javascript:`function invertTree(root) {
  if (!root) return null
  const left = invertTree(root.left)
  const right = invertTree(root.right)
  root.left = right
  root.right = left
  return root
}
`,python:`def invert_tree(root):
    if root is None:
        return None
    root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root
`},explanation:`Recursively invert both subtrees, then attach the inverted right subtree on the left and the inverted left subtree on the right. Computing both results before assigning avoids losing a subtree. Every node is visited once.`,complexity:{time:`O(n)`,space:`O(h) for the call stack`}},{id:`same-tree`,title:`Same Tree`,difficulty:`easy`,pattern:`Recursion over two trees`,topic:`swe-trees`,tags:[`tree`,`recursion`],prompt:"Given the roots of two binary trees, `p` and `q`, return `true` (`True` in Python) if the trees are identical: the same shape, with equal values in matching positions. Otherwise return `false`.\n\nTrees in the tests are written as level-order arrays, with `null` for a missing child (for example `[3, 9, 20, null, null, 15, 7]`). Your function receives a real `TreeNode` (with `val`, `left` and `right`), or `None`/`null` for an empty tree.",examples:[{input:`p = [1, 2, 3], q = [1, 2, 3]`,output:`true`},{input:`p = [1, 2], q = [1, null, 2]`,output:`false`,explain:`Same values, but 2 is a left child in one tree and a right child in the other.`}],constraints:[`0 <= number of nodes in each tree <= 100`,`-10^4 <= node value <= 10^4`],function:{javascript:`isSameTree`,python:`is_same_tree`},params:[`p`,`q`],argTypes:[`tree`,`tree`],starter:{javascript:`function isSameTree(p, q) {
  // p and q are TreeNodes or null
}
`,python:`def is_same_tree(p, q):
    # p and q are TreeNodes or None
    pass
`},tests:[{args:[[1,2,3],[1,2,3]],expected:!0},{args:[[1,2],[1,null,2]],expected:!1},{args:[[1,2,1],[1,1,2]],expected:!1},{args:[[],[]],expected:!0,hidden:!0},{args:[[1],[]],expected:!1,hidden:!0},{args:[[5,4,7,null,3],[5,4,7,null,3]],expected:!0,hidden:!0},{args:[[5,4,7,null,3],[5,4,7,3]],expected:!1,hidden:!0}],compare:`exact`,hints:[`Handle the cases where one or both nodes are empty first.`,`Two non-empty trees are the same when their root values are equal and both pairs of subtrees are the same.`],solution:{javascript:`function isSameTree(p, q) {
  if (!p && !q) return true
  if (!p || !q) return false
  return p.val === q.val && isSameTree(p.left, q.left) && isSameTree(p.right, q.right)
}
`,python:`def is_same_tree(p, q):
    if p is None and q is None:
        return True
    if p is None or q is None:
        return False
    return p.val == q.val and is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)
`},explanation:`Walk both trees together. Two empty trees match; exactly one empty tree does not. Otherwise the values must match and the left subtrees and right subtrees must match recursively. The walk stops at the first difference.`,complexity:{time:`O(min(n, m))`,space:`O(h) for the call stack`}},{id:`binary-tree-level-order`,title:`Level Order Traversal`,difficulty:`medium`,pattern:`BFS by level`,topic:`swe-trees`,tags:[`tree`,`bfs`,`queue`],prompt:"Given the `root` of a binary tree, return its values level by level: a list of lists where the first inner list holds the root, the second holds every node one level down from left to right, and so on.\n\nTrees in the tests are written as level-order arrays, with `null` for a missing child (for example `[3, 9, 20, null, null, 15, 7]`). Your function receives a real `TreeNode` (with `val`, `left` and `right`), or `None`/`null` for an empty tree. An empty tree gives an empty list.",examples:[{input:`root = [3, 9, 20, null, null, 15, 7]`,output:`[[3], [9, 20], [15, 7]]`},{input:`root = [1]`,output:`[[1]]`}],constraints:[`0 <= number of nodes <= 2000`,`-1000 <= node value <= 1000`],function:{javascript:`levelOrder`,python:`level_order`},params:[`root`],argTypes:[`tree`],starter:{javascript:`function levelOrder(root) {
  // root is a TreeNode or null; return an array of arrays
}
`,python:`def level_order(root):
    # root is a TreeNode or None; return a list of lists
    pass
`},tests:[{args:[[3,9,20,null,null,15,7]],expected:[[3],[9,20],[15,7]]},{args:[[1]],expected:[[1]]},{args:[[]],expected:[]},{args:[[1,2,3,4,null,null,5]],expected:[[1],[2,3],[4,5]],hidden:!0},{args:[[1,2,null,3,null,4]],expected:[[1],[2],[3],[4]],hidden:!0},{args:[[1,2,3,4,5,6,7]],expected:[[1],[2,3],[4,5,6,7]],hidden:!0},{args:[[0,-1,1,null,-2]],expected:[[0],[-1,1],[-2]],hidden:!0}],compare:`exact`,hints:[`Use a queue. Which order do nodes come out of a queue in?`,`At the start of each level, the queue holds exactly the nodes of that level. Save its size before you start popping.`,`Pop that many nodes, collect their values, and push their children for the next level.`],solution:{javascript:`function levelOrder(root) {
  const levels = []
  let level = root ? [root] : []
  while (level.length) {
    levels.push(level.map((node) => node.val))
    const next = []
    for (const node of level) {
      if (node.left) next.push(node.left)
      if (node.right) next.push(node.right)
    }
    level = next
  }
  return levels
}
`,python:`from collections import deque

def level_order(root):
    if root is None:
        return []
    levels = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        levels.append(level)
    return levels
`},explanation:`Breadth-first search with a queue. At the start of each round the queue holds one full level, so popping exactly that many nodes and pushing their children separates the levels cleanly. The JavaScript version keeps each level in its own array, which avoids the cost of array.shift().`,complexity:{time:`O(n)`,space:`O(w), the maximum width of the tree`}},{id:`validate-binary-search-tree`,title:`Validate a Binary Search Tree`,difficulty:`medium`,pattern:`Recursion with bounds`,topic:`swe-trees`,tags:[`tree`,`binary search tree`,`dfs`],prompt:"Given the `root` of a binary tree, return `true` (`True` in Python) if it is a valid binary search tree and `false` otherwise.\n\nIn a valid BST, for every node:\n\n- every value in its left subtree is strictly smaller than the node's value, and\n- every value in its right subtree is strictly larger.\n\nDuplicates are not allowed, so a value equal to an ancestor's value makes the tree invalid. An empty tree is valid. Trees in the tests are written as level-order arrays, with `null` for a missing child (for example `[3, 9, 20, null, null, 15, 7]`). Your function receives a real `TreeNode` (with `val`, `left` and `right`), or `None`/`null` for an empty tree.",examples:[{input:`root = [2, 1, 3]`,output:`true`},{input:`root = [5, 1, 4, null, null, 3, 6]`,output:`false`,explain:`4 is in the right subtree of 5 but is smaller than 5.`},{input:`root = [5, 1, 6, null, null, 3, 7]`,output:`false`,explain:`Each parent and child pair looks fine, but 3 is in the right subtree of 5.`}],constraints:[`0 <= number of nodes <= 10^4`,`-2^31 <= node value <= 2^31 - 1`],function:{javascript:`isValidBST`,python:`is_valid_bst`},params:[`root`],argTypes:[`tree`],starter:{javascript:`function isValidBST(root) {
  // root is a TreeNode or null; return true or false
}
`,python:`def is_valid_bst(root):
    # root is a TreeNode or None; return True or False
    pass
`},tests:[{args:[[2,1,3]],expected:!0},{args:[[5,1,4,null,null,3,6]],expected:!1},{args:[[5,1,6,null,null,3,7]],expected:!1},{args:[[]],expected:!0,hidden:!0},{args:[[1]],expected:!0,hidden:!0},{args:[[2,2,2]],expected:!1,hidden:!0},{args:[[10,5,15,3,7,12,20]],expected:!0,hidden:!0},{args:[[3,1,5,0,2,4,6]],expected:!0,hidden:!0},{args:[[-2147483648,null,2147483647]],expected:!0,hidden:!0},{args:[[8,4,12,2,9,10,14]],expected:!1,hidden:!0}],compare:`exact`,hints:[`Comparing each node with its two children is not enough. Find a tree where every parent and child pair is fine but the tree is still invalid.`,`Every node must lie within a range set by its ancestors. What range applies to the root?`,`Recurse with (low, high) bounds: going left, the node's value becomes the new upper bound; going right, it becomes the new lower bound. Use infinities for the root so extreme values still pass.`],solution:{javascript:`function isValidBST(root) {
  const check = (node, low, high) => {
    if (!node) return true
    if (node.val <= low || node.val >= high) return false
    return check(node.left, low, node.val) && check(node.right, node.val, high)
  }
  return check(root, -Infinity, Infinity)
}
`,python:`def is_valid_bst(root):
    def check(node, low, high):
        if node is None:
            return True
        if not (low < node.val < high):
            return False
        return check(node.left, low, node.val) and check(node.right, node.val, high)
    return check(root, float("-inf"), float("inf"))
`},explanation:`Pass down the range of values a node is allowed to hold. The root may hold anything. A left child inherits the parent's lower bound and uses the parent's value as its upper bound; a right child does the opposite. Any node outside its range breaks the BST property. An inorder traversal that checks for strictly increasing values is an equally good answer.`,complexity:{time:`O(n)`,space:`O(h) for the call stack`}},{id:`lowest-common-ancestor-bst`,title:`Lowest Common Ancestor in a BST`,difficulty:`medium`,pattern:`BST walk`,topic:`swe-trees`,tags:[`tree`,`binary search tree`],prompt:"You are given the `root` of a binary search tree with unique values, and two values `p` and `q` that both appear in the tree. Return the **value** of their lowest common ancestor: the deepest node that has both `p` and `q` in its subtree. A node counts as an ancestor of itself.\n\nTrees in the tests are written as level-order arrays, with `null` for a missing child (for example `[3, 9, 20, null, null, 15, 7]`). Your function receives a real `TreeNode` (with `val`, `left` and `right`), or `None`/`null` for an empty tree. `p` and `q` are plain numbers, not nodes.\n\nUse the BST ordering: you should not need to search the whole tree.",examples:[{input:`root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 2, q = 8`,output:`6`},{input:`root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 2, q = 4`,output:`2`,explain:`2 is an ancestor of 4, and a node is an ancestor of itself.`}],constraints:[`2 <= number of nodes <= 10^5`,`All values are unique`,`p != q, and both exist in the tree`],function:{javascript:`lowestCommonAncestor`,python:`lowest_common_ancestor`},params:[`root`,`p`,`q`],argTypes:[`tree`,null,null],starter:{javascript:`function lowestCommonAncestor(root, p, q) {
  // root is a TreeNode; p and q are values. Return a value.
}
`,python:`def lowest_common_ancestor(root, p, q):
    # root is a TreeNode; p and q are values. Return a value.
    pass
`},tests:[{args:[[6,2,8,0,4,7,9,null,null,3,5],2,8],expected:6},{args:[[6,2,8,0,4,7,9,null,null,3,5],2,4],expected:2},{args:[[2,1],2,1],expected:2},{args:[[6,2,8,0,4,7,9,null,null,3,5],3,5],expected:4,hidden:!0},{args:[[6,2,8,0,4,7,9,null,null,3,5],0,5],expected:2,hidden:!0},{args:[[6,2,8,0,4,7,9,null,null,3,5],7,9],expected:8,hidden:!0},{args:[[6,2,8,0,4,7,9,null,null,3,5],9,3],expected:6,hidden:!0},{args:[[5,3,8,2,4,7,9,1],1,4],expected:3,hidden:!0}],compare:`exact`,hints:[`Start at the root. If both values are smaller than the current node, where must their common ancestor be?`,`Move left when both values are smaller, right when both are larger.`,`The first node where they are not on the same side (or where one of them equals the node) is the answer.`],solution:{javascript:`function lowestCommonAncestor(root, p, q) {
  let node = root
  while (node) {
    if (p < node.val && q < node.val) node = node.left
    else if (p > node.val && q > node.val) node = node.right
    else return node.val
  }
  return null
}
`,python:`def lowest_common_ancestor(root, p, q):
    node = root
    while node:
        if p < node.val and q < node.val:
            node = node.left
        elif p > node.val and q > node.val:
            node = node.right
        else:
            return node.val
    return None
`},explanation:`Walk down from the root using the BST property. While both values are on the same side of the current node, the common ancestor must be on that side too. At the first node where they split (or where one of them is the node itself), that node is the lowest common ancestor. Only one root-to-node path is walked.`,complexity:{time:`O(h)`,space:`O(1)`}},{id:`kth-smallest-in-bst`,title:`Kth Smallest Value in a BST`,difficulty:`medium`,pattern:`In-order traversal with early exit`,topic:`swe-trees`,tags:[`tree`,`binary search tree`,`depth-first search`],prompt:"Given the `root` of a binary search tree with distinct values and an integer `k`, return the `k`th smallest value in the tree, counting from 1. Stop as soon as you have the answer instead of collecting every value.",examples:[{input:`root = [5, 3, 8, 2, 4, 7, 9, 1], k = 3`,output:`3`,explain:`In sorted order the values are 1, 2, 3, 4, 5, 7, 8, 9.`},{input:`root = [20, 10, 30, 5, 15, 25, 35], k = 7`,output:`35`,explain:`k equals the number of nodes, so the answer is the largest value.`}],constraints:[`1 <= k <= number of nodes <= 10^4`,`All values are distinct`],function:{javascript:`kthSmallest`,python:`kth_smallest`},params:[`root`,`k`],argTypes:[`tree`,null],starter:{javascript:`function kthSmallest(root, k) {
  // root is a TreeNode (val, left, right); return a value
}
`,python:`def kth_smallest(root, k):
    # root is a TreeNode (val, left, right); return a value
    pass
`},tests:[{args:[[5,3,8,2,4,7,9,1],3],expected:3},{args:[[20,10,30,5,15,25,35],7],expected:35},{args:[[42],1],expected:42,hidden:!0},{args:[[5,4,null,3,null,2,null,1],2],expected:2,hidden:!0},{args:[[1,null,2,null,3,null,4,null,5],4],expected:4,hidden:!0},{args:[[5,3,8,2,4,7,9,1],1],expected:1,hidden:!0},{args:[[-48,null,-34,null,-2,-10,49,-21,-9,46,null,-24,-11,null,null,22,47,null,null,null,null,3,41,null,null,null,8],6],expected:-10,hidden:!0},{args:[[-48,null,-34,null,-2,-10,49,-21,-9,46,null,-24,-11,null,null,22,47,null,null,null,null,3,41,null,null,null,8],15],expected:49,hidden:!0}],compare:`exact`,hints:[`An in-order traversal (left, node, right) of a binary search tree visits the values in increasing order.`,`Count nodes as the in-order traversal visits them; the kth node visited is the answer.`,`An iterative traversal with an explicit stack makes stopping early easy: push left children, pop a node, count it, then move to its right child.`],solution:{javascript:`function kthSmallest(root, k) {
  const stack = []
  let node = root
  while (node || stack.length > 0) {
    while (node) { // go as far left as possible
      stack.push(node)
      node = node.left
    }
    node = stack.pop() // the next value in sorted order
    k--
    if (k === 0) return node.val
    node = node.right
  }
  return null
}
`,python:`def kth_smallest(root, k):
    stack = []
    node = root
    while node or stack:
        while node:                     # go as far left as possible
            stack.append(node)
            node = node.left
        node = stack.pop()              # the next value in sorted order
        k -= 1
        if k == 0:
            return node.val
        node = node.right
    return None
`},explanation:`In-order traversal of a BST produces the values in sorted order, so the kth node it visits is the answer. The iterative version keeps the path of pending ancestors on a stack and stops after k pops, so it costs O(h + k) instead of O(n) for a tree of height h. If the tree changed often and this query ran many times, storing subtree sizes in each node would let you walk straight to the answer in O(h).`,complexity:{time:`O(h + k) for height h`,space:`O(h)`}},{id:`build-tree-preorder-inorder`,title:`Rebuild a Tree From Preorder and Inorder`,difficulty:`medium`,pattern:`Divide and conquer with an index map`,topic:`swe-trees`,tags:[`tree`,`recursion`,`hash map`],prompt:"You get two lists for the same binary tree, whose values are all distinct: `preorder` (node, then its left subtree, then its right subtree) and `inorder` (left subtree, then node, then right subtree). Rebuild the tree and return its root.",examples:[{input:`preorder = [8, 4, 2, 6, 12, 10, 14], inorder = [2, 4, 6, 8, 10, 12, 14]`,output:`[8, 4, 12, 2, 6, 10, 14]`,explain:`8 comes first in preorder, so it is the root. In inorder, 2, 4, 6 sit to its left and 10, 12, 14 to its right.`},{input:`preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]`,output:`[3, 9, 20, null, null, 15, 7]`}],constraints:[`0 <= number of nodes <= 3000`,`preorder and inorder hold the same distinct values`],function:{javascript:`buildTree`,python:`build_tree`},params:[`preorder`,`inorder`],returnType:`tree`,starter:{javascript:`function buildTree(preorder, inorder) {
  // return the root: new TreeNode(val, left, right), or null for an empty tree
}
`,python:`def build_tree(preorder, inorder):
    # return the root: TreeNode(val, left, right), or None for an empty tree
    pass
`},tests:[{args:[[8,4,2,6,12,10,14],[2,4,6,8,10,12,14]],expected:[8,4,12,2,6,10,14]},{args:[[3,9,20,15,7],[9,3,15,20,7]],expected:[3,9,20,null,null,15,7]},{args:[[],[]],expected:[],hidden:!0},{args:[[5],[5]],expected:[5],hidden:!0},{args:[[1,2,3,4],[4,3,2,1]],expected:[1,2,null,3,null,4],hidden:!0},{args:[[1,2,3,4],[1,2,3,4]],expected:[1,null,2,null,3,null,4],hidden:!0},{args:[[14,22,-20,29,4,18,-24,-15,-26,-8,30,10,15,8,11],[-20,22,29,14,-24,-15,18,-26,4,10,30,15,8,-8,11]],expected:[14,22,4,-20,29,18,-8,null,null,null,null,-24,-26,30,11,null,-15,null,null,10,15,null,null,null,null,null,null,null,8],hidden:!0},{args:[[-1,-2,-3],[-2,-1,-3]],expected:[-1,-2,-3],hidden:!0}],compare:`exact`,hints:[`The first value in preorder is always the root. Its position in inorder splits the remaining values into the left subtree and the right subtree.`,`If the root sits at index m of the current inorder range, the left subtree has m - lo values, and they come right after the root in preorder.`,`Slicing lists at every level costs O(n^2). Instead, build a map from value to inorder index once, and consume preorder with one pointer: build the root, then the whole left subtree, then the right subtree.`],solution:{javascript:`function buildTree(preorder, inorder) {
  const where = new Map(inorder.map((v, i) => [v, i])) // value -> inorder index
  let next = 0 // the next preorder value is the next root to build
  const build = (lo, hi) => { // build the subtree whose values are inorder[lo..hi]
    if (lo > hi) return null
    const value = preorder[next++]
    const node = new TreeNode(value)
    const mid = where.get(value)
    node.left = build(lo, mid - 1) // preorder lists the whole left subtree first
    node.right = build(mid + 1, hi)
    return node
  }
  return build(0, inorder.length - 1)
}
`,python:`def build_tree(preorder, inorder):
    where = {v: i for i, v in enumerate(inorder)}   # value -> inorder index
    next_root = 0

    def build(lo, hi):                  # build the subtree whose values are inorder[lo..hi]
        nonlocal next_root
        if lo > hi:
            return None
        value = preorder[next_root]
        next_root += 1
        node = TreeNode(value)
        mid = where[value]
        node.left = build(lo, mid - 1)  # preorder lists the whole left subtree first
        node.right = build(mid + 1, hi)
        return node

    return build(0, len(inorder) - 1)
`},explanation:`Preorder tells you which value is the root of each subtree, and inorder tells you which values belong on each side of it. Building the left subtree completely before the right one consumes preorder in exactly the order it was written, so a single advancing pointer replaces slicing. The value-to-index map makes each split O(1), for O(n) overall. Distinct values are what make the split unambiguous.`,complexity:{time:`O(n)`,space:`O(n) for the map, plus O(h) recursion`}},{id:`binary-tree-max-path-sum`,title:`Maximum Path Sum in a Binary Tree`,difficulty:`hard`,pattern:`Post-order recursion with a global best`,topic:`swe-trees`,tags:[`tree`,`recursion`,`dynamic programming`],prompt:"A **path** in a binary tree is a sequence of nodes in which each neighboring pair is joined by an edge, and no node appears twice. A path contains at least one node and does not have to pass through the root. Given a non-empty tree `root` whose values may be negative, return the largest sum of values along any path.",examples:[{input:`root = [1, 2, 3]`,output:`6`,explain:`The path 2 -> 1 -> 3 sums to 6.`},{input:`root = [-8, 9, 20, null, null, 15, 7]`,output:`42`,explain:`The best path 15 -> 20 -> 7 skips the negative root.`}],constraints:[`1 <= number of nodes <= 3 * 10^4`,`-1000 <= node value <= 1000`],function:{javascript:`maxPathSum`,python:`max_path_sum`},params:[`root`],argTypes:[`tree`],starter:{javascript:`function maxPathSum(root) {
  // root is a TreeNode (val, left, right)
}
`,python:`def max_path_sum(root):
    # root is a TreeNode (val, left, right)
    pass
`},tests:[{args:[[1,2,3]],expected:6},{args:[[-8,9,20,null,null,15,7]],expected:42},{args:[[-3]],expected:-3,hidden:!0},{args:[[-2,-1]],expected:-1,hidden:!0},{args:[[2,-1]],expected:2,hidden:!0},{args:[[5,4,8,11,null,13,4,7,2,null,null,null,1]],expected:48,hidden:!0},{args:[[1,-2,3,4,5,-6,2]],expected:9,hidden:!0},{args:[[4,3,2,null,2,8,4,null,null,8,null,-3,null,5,-4,4,null,-8,null,null,null,null,-3,-2,null,null,null,null,6]],expected:32,hidden:!0},{args:[[3,-9,0,-1,1,null,-5,3,-7,-5,null,-2,null,null,null,null,null,-6,null,null,null,-4]],expected:3,hidden:!0}],compare:`exact`,hints:[`Every path has one highest node, where it can bend: it comes up from at most one child branch and goes down into at most one other.`,"Write gain(node): the best sum of a path that starts at node and goes straight down. It is `node.val + max(gain(left), gain(right), 0)`; a branch with a negative gain is better left out.","While computing gain, update a global best with the path that bends at this node: `node.val + max(gain(left), 0) + max(gain(right), 0)`. Start best at the root value, not 0, so an all-negative tree still works."],solution:{javascript:`function maxPathSum(root) {
  let best = root.val
  // Best sum of a downward path that starts at node (0 for an empty subtree).
  const gain = (node) => {
    if (!node) return 0
    const left = Math.max(gain(node.left), 0) // drop branches that only hurt
    const right = Math.max(gain(node.right), 0)
    best = Math.max(best, node.val + left + right) // the path that bends here
    return node.val + Math.max(left, right) // a parent can use only one branch
  }
  gain(root)
  return best
}
`,python:`def max_path_sum(root):
    best = root.val

    def gain(node):
        # Best sum of a downward path that starts at node (0 for an empty subtree).
        nonlocal best
        if node is None:
            return 0
        left = max(gain(node.left), 0)      # drop branches that only hurt
        right = max(gain(node.right), 0)
        best = max(best, node.val + left + right)   # the path that bends here
        return node.val + max(left, right)          # a parent can use only one branch

    gain(root)
    return best
`},explanation:`Each node plays two roles. As the top of a path it can join both children's best downward gains, which is the candidate checked against best. As part of its parent's path it can extend only one branch, which is what gain returns. Clamping gains at 0 lets a path skip harmful subtrees, and initializing best to the root value (not 0) handles trees where every value is negative. One post-order pass visits each node once.`,complexity:{time:`O(n)`,space:`O(h) for the recursion`}},{id:`serialize-deserialize-tree`,title:`Serialize and Deserialize a Binary Tree`,difficulty:`hard`,pattern:`Preorder with null markers`,topic:`swe-trees`,tags:[`tree`,`design`,`string`],prompt:"Write two functions. `serialize(root)` turns a binary tree into a string, and `deserialize(data)` rebuilds the identical tree, with the same shape and values, from that string. You choose the format.\n\nThe tests call `codec(root)`, which is already written in the starter: it serializes the tree, checks that the result is a string, and returns `deserialize` of that string. Values can be negative or have several digits. Keep the whole tree in the string; do not stash it in a global variable.",examples:[{input:`root = [1, 2, 3, null, null, 4, 5]`,output:`[1, 2, 3, null, null, 4, 5]`,explain:`One possible string is "1,2,#,#,3,4,#,#,5,#,#": preorder with # for every missing child.`},{input:`root = []`,output:`[]`,explain:`An empty tree must survive the round trip too.`}],constraints:[`0 <= number of nodes <= 10^4`,`-1000 <= node value <= 1000`],function:{javascript:`codec`,python:`codec`},params:[`root`],argTypes:[`tree`],returnType:`tree`,starter:{javascript:`function serialize(root) {
  // turn the tree into a string
}

function deserialize(data) {
  // rebuild the tree from the string and return its root
}

// The tests call codec(root). Leave it as it is.
function codec(root) {
  const data = serialize(root)
  if (typeof data !== 'string') throw new Error('serialize must return a string')
  return deserialize(data)
}
`,python:`def serialize(root):
    # turn the tree into a string
    pass


def deserialize(data):
    # rebuild the tree from the string and return its root
    pass


# The tests call codec(root). Leave it as it is.
def codec(root):
    data = serialize(root)
    if not isinstance(data, str):
        raise TypeError("serialize must return a string")
    return deserialize(data)
`},tests:[{args:[[1,2,3,null,null,4,5]],expected:[1,2,3,null,null,4,5]},{args:[[]],expected:[]},{args:[[-7]],expected:[-7],hidden:!0},{args:[[10,-20,30,null,-40]],expected:[10,-20,30,null,-40],hidden:!0},{args:[[0,0,0,0,null,null,0]],expected:[0,0,0,0,null,null,0],hidden:!0},{args:[[1,null,2,null,3,null,4]],expected:[1,null,2,null,3,null,4],hidden:!0},{args:[[123,45,678,9]],expected:[123,45,678,9],hidden:!0},{args:[[30,29,null,28,null,27,null,26,null,25,null,24,null,23,null,22,null,21,null,20,null,19,null,18,null,17,null,16,null,15,null,14,null,13,null,12,null,11,null,10,null,9,null,8,null,7,null,6,null,5,null,4,null,3,null,2,null,1]],expected:[30,29,null,28,null,27,null,26,null,25,null,24,null,23,null,22,null,21,null,20,null,19,null,18,null,17,null,16,null,15,null,14,null,13,null,12,null,11,null,10,null,9,null,8,null,7,null,6,null,5,null,4,null,3,null,2,null,1],hidden:!0},{args:[[-112,947,-937,-923,null,-640,119,null,691,409,null,570,-460,216,-488,null,-186,null,null,628,361,null,-619,null,null,null,null,null,null,null,-43,-462,null,-135,null,null,null,null,-511]],expected:[-112,947,-937,-923,null,-640,119,null,691,409,null,570,-460,216,-488,null,-186,null,null,628,361,null,-619,null,null,null,null,null,null,null,-43,-462,null,-135,null,null,null,null,-511],hidden:!0}],compare:`exact`,hints:[`A preorder listing alone is ambiguous, but it becomes unambiguous once you also write a marker such as # for every missing child.`,`Join the tokens with commas so negative and multi-digit values stay intact, for example "1,2,#,#,3,#,#".`,`To deserialize, split on commas and consume the tokens in the same recursive order: read a token; # means null, otherwise make a node, then build its left subtree, then its right subtree.`],solution:{javascript:`function serialize(root) {
  const parts = []
  const walk = (node) => {
    if (!node) {
      parts.push('#') // marks a missing child
      return
    }
    parts.push(String(node.val))
    walk(node.left)
    walk(node.right)
  }
  walk(root)
  return parts.join(',')
}

function deserialize(data) {
  const tokens = data.split(',')
  let i = 0
  const build = () => {
    const token = tokens[i++]
    if (token === '#') return null
    const node = new TreeNode(Number(token))
    node.left = build() // same order as serialize: node, left, right
    node.right = build()
    return node
  }
  return build()
}

// The tests call codec(root). Leave it as it is.
function codec(root) {
  const data = serialize(root)
  if (typeof data !== 'string') throw new Error('serialize must return a string')
  return deserialize(data)
}
`,python:`def serialize(root):
    parts = []

    def walk(node):
        if node is None:
            parts.append("#")           # marks a missing child
            return
        parts.append(str(node.val))
        walk(node.left)
        walk(node.right)

    walk(root)
    return ",".join(parts)


def deserialize(data):
    tokens = iter(data.split(","))

    def build():
        token = next(tokens)
        if token == "#":
            return None
        node = TreeNode(int(token))
        node.left = build()             # same order as serialize: node, left, right
        node.right = build()
        return node

    return build()


# The tests call codec(root). Leave it as it is.
def codec(root):
    data = serialize(root)
    if not isinstance(data, str):
        raise TypeError("serialize must return a string")
    return deserialize(data)
`},explanation:`Preorder with explicit null markers pins down the tree exactly: when the reader meets a value it knows a node starts there, and the markers tell it where each subtree ends. Deserializing replays the same recursion, consuming one token per call. Commas keep negative and multi-digit values separate. A level-order format with null markers, like the one these tests use to describe trees, works just as well. Very deep trees can hit the recursion limit, which an explicit stack avoids.`,complexity:{time:`O(n) for each direction`,space:`O(n) for the string, plus O(h) recursion`}}],Ae={set:W,title:G,challenges:K},je=e({challenges:()=>X,default:()=>Me,description:()=>Y,set:()=>q,title:()=>J}),q=`tries-union-find`,J=`Tries and union-find`,Y=`Prefix trees for word lookups and autocomplete, and union-find for merging groups and spotting cycles.`,X=[{id:`implement-trie`,title:`Implement a Trie (Operations List)`,difficulty:`medium`,pattern:`Trie (prefix tree)`,topic:`swe-advanced-structures`,tags:[`trie`,`design`,`string`],prompt:'A **trie** (prefix tree) stores words one letter per level, so words that begin the same way share a path from the root. Build one and replay a list of operations on it:\n\n- `["insert", word]` adds `word`.\n- `["search", word]` is `true` only if `word` itself was inserted earlier.\n- `["startsWith", prefix]` is `true` if at least one inserted word begins with `prefix`.\n\nReturn a list with the result of every `search` and `startsWith`, in order; `insert` produces no output. Each operation should take O(L) time for a word of length L, however many words are stored.',examples:[{input:`ops = [["insert", "card"], ["search", "car"], ["startsWith", "car"], ["insert", "car"], ["search", "car"]]`,output:`[false, true, true]`,explain:`"car" is only a prefix until it is inserted as a word of its own.`},{input:`ops = [["insert", "dog"], ["startsWith", "do"], ["startsWith", "dot"], ["search", "dog"]]`,output:`[true, false, true]`}],constraints:[`0 <= ops.length <= 10^4`,`1 <= word.length <= 30`,`Words contain only lowercase English letters`],function:{javascript:`trieOps`,python:`trie_ops`},params:[`ops`],starter:{javascript:`function trieOps(ops) {
  const out = []
  // build your trie here, for example a root node like { children: new Map(), end: false }
  for (const [op, word] of ops) {
    // op is "insert", "search" or "startsWith"
  }
  return out
}
`,python:`def trie_ops(ops):
    out = []
    # build your trie here, for example a root node like {"children": {}, "end": False}
    for op, word in ops:
        # op is "insert", "search" or "startsWith"
        pass
    return out
`},tests:[{args:[[[`insert`,`card`],[`search`,`car`],[`startsWith`,`car`],[`insert`,`car`],[`search`,`car`]]],expected:[!1,!0,!0]},{args:[[[`insert`,`dog`],[`startsWith`,`do`],[`startsWith`,`dot`],[`search`,`dog`]]],expected:[!0,!1,!0]},{args:[[[`insert`,`car`],[`insert`,`cart`],[`search`,`ca`],[`startsWith`,`cart`],[`startsWith`,`carts`],[`search`,`cart`]]],expected:[!1,!0,!1,!0]},{args:[[]],expected:[],hidden:!0},{args:[[[`search`,`a`],[`startsWith`,`a`]]],expected:[!1,!1],hidden:!0},{args:[[[`insert`,`bee`],[`insert`,`bee`],[`search`,`bee`],[`startsWith`,`be`],[`search`,`b`]]],expected:[!0,!0,!1],hidden:!0},{args:[[[`insert`,`a`],[`search`,`a`],[`startsWith`,`a`],[`search`,`aa`],[`startsWith`,`aa`],[`insert`,`aa`],[`search`,`aa`],[`search`,`a`]]],expected:[!0,!0,!1,!1,!0,!0],hidden:!0},{args:[[[`insert`,`apple`],[`search`,`apples`],[`startsWith`,`apples`],[`search`,`appl`],[`startsWith`,`b`]]],expected:[!1,!1,!1,!1],hidden:!0},{args:[[[`insert`,`abc`],[`insert`,`c`],[`insert`,`cac`],[`startsWith`,`a`],[`startsWith`,`aaac`],[`insert`,`c`],[`insert`,`cc`],[`insert`,`aaac`],[`insert`,`bac`],[`insert`,`cca`],[`insert`,`ba`],[`insert`,`c`],[`startsWith`,`ccbb`],[`insert`,`bbaa`],[`search`,`c`],[`insert`,`bcbb`],[`startsWith`,`c`],[`startsWith`,`ba`],[`search`,`acac`],[`startsWith`,`cbc`],[`insert`,`aabb`],[`search`,`c`],[`search`,`bcbc`],[`search`,`b`],[`startsWith`,`ca`],[`search`,`a`],[`startsWith`,`ca`],[`startsWith`,`baab`],[`search`,`abc`],[`insert`,`bcba`],[`insert`,`a`],[`insert`,`ca`],[`insert`,`cabb`],[`search`,`bc`],[`insert`,`acc`],[`startsWith`,`ccbb`],[`insert`,`abcb`],[`startsWith`,`aa`],[`insert`,`ab`],[`insert`,`a`]]],expected:[!0,!1,!1,!0,!0,!0,!1,!1,!0,!1,!1,!0,!1,!0,!1,!0,!1,!1,!0],hidden:!0}],compare:`exact`,hints:[`Each node needs two things: a map from letter to child node, and a flag that says "a word ends here".`,`insert walks letter by letter, creating missing children, then sets the end flag on the last node. search and startsWith share one helper that walks the letters and returns the node it stops on, or nothing if a letter is missing.`,`search needs the walk to succeed and the end flag to be set; startsWith only needs the walk to succeed.`],solution:{javascript:`function trieOps(ops) {
  const root = { children: new Map(), end: false }
  // Follow the letters from the root; return the last node, or null if a letter is missing.
  const walk = (text) => {
    let node = root
    for (const ch of text) {
      node = node.children.get(ch)
      if (!node) return null
    }
    return node
  }
  const out = []
  for (const [op, word] of ops) {
    if (op === 'insert') {
      let node = root
      for (const ch of word) {
        if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), end: false })
        node = node.children.get(ch)
      }
      node.end = true
    } else if (op === 'search') {
      const node = walk(word)
      out.push(node !== null && node.end)
    } else {
      out.push(walk(word) !== null)
    }
  }
  return out
}
`,python:`class TrieNode:
    def __init__(self):
        self.children = {}   # letter -> TrieNode
        self.end = False     # True if a word ends at this node


def trie_ops(ops):
    root = TrieNode()

    def walk(text):
        # Follow the letters from the root; return the last node, or None if a letter is missing.
        node = root
        for ch in text:
            node = node.children.get(ch)
            if node is None:
                return None
        return node

    out = []
    for op, word in ops:
        if op == "insert":
            node = root
            for ch in word:
                if ch not in node.children:
                    node.children[ch] = TrieNode()
                node = node.children[ch]
            node.end = True
        elif op == "search":
            node = walk(word)
            out.append(node is not None and node.end)
        else:
            out.append(walk(word) is not None)
    return out
`},explanation:`Every node maps letters to children and carries an end-of-word flag. Inserting walks the word, creating missing nodes, and marks the last one. search and startsWith both walk the same path; the only difference is that search also requires the end flag, which is why "car" is not found after inserting only "card". Each operation touches one node per letter, so it costs O(L) no matter how many words are stored.`,complexity:{time:`O(L) per operation for a word of length L`,space:`O(total letters inserted)`}},{id:`autocomplete-suggestions`,title:`Autocomplete Suggestions`,difficulty:`medium`,pattern:`Trie with stored suggestions`,topic:`swe-advanced-structures`,tags:[`trie`,`string`,`sorting`],prompt:"You are building the suggestion list under a search box. Given a list of distinct lowercase `words` and the text `typed`, which the user enters one letter at a time, return a list with one entry per letter typed.\n\nEntry `i` holds the words that start with the first `i + 1` letters of `typed`: at most three of them, the three that come first in alphabetical order, listed in that order. If no word starts with that prefix, the entry is an empty list.",examples:[{input:`words = ["carpet", "car", "cart", "care", "cargo", "cat", "dog"], typed = "cart"`,output:`[["car", "care", "cargo"], ["car", "care", "cargo"], ["car", "care", "cargo"], ["cart"]]`,explain:`After "c", "ca" and "car" the three alphabetically smallest matches are car, care and cargo. Only cart starts with "cart".`},{input:`words = ["apple", "apply", "ape", "banana"], typed = "apz"`,output:`[["ape", "apple", "apply"], ["ape", "apple", "apply"], []]`,explain:`No word starts with "apz", so the last entry is empty.`}],constraints:[`0 <= words.length <= 1000`,`1 <= typed.length <= 100`,`All strings contain only lowercase English letters`,`The words are distinct`],function:{javascript:`autocomplete`,python:`autocomplete`},params:[`words`,`typed`],starter:{javascript:`function autocomplete(words, typed) {
  // your code here
}
`,python:`def autocomplete(words, typed):
    # your code here
    pass
`},tests:[{args:[[`carpet`,`car`,`cart`,`care`,`cargo`,`cat`,`dog`],`cart`],expected:[[`car`,`care`,`cargo`],[`car`,`care`,`cargo`],[`car`,`care`,`cargo`],[`cart`]]},{args:[[`apple`,`apply`,`ape`,`banana`],`apz`],expected:[[`ape`,`apple`,`apply`],[`ape`,`apple`,`apply`],[]]},{args:[[`zebra`],`zebras`],expected:[[`zebra`],[`zebra`],[`zebra`],[`zebra`],[`zebra`],[]]},{args:[[`b`,`ba`,`bab`,`babe`,`baby`,`bat`],`bab`],expected:[[`b`,`ba`,`bab`],[`ba`,`bab`,`babe`],[`bab`,`babe`,`baby`]],hidden:!0},{args:[[],`a`],expected:[[]],hidden:!0},{args:[[`mango`,`melon`],`x`],expected:[[]],hidden:!0},{args:[[`ab`,`abc`,`abd`,`abe`,`abf`],`abz`],expected:[[`ab`,`abc`,`abd`],[`ab`,`abc`,`abd`],[]],hidden:!0},{args:[`ba.cc.baac.bbca.cb.bb.bccc.aabc.ccaa.acab.bacc.cbab.aa.a.bca.aaa.bba.bac.c.bc.ccca.aaca.abb.ca.cbbc.bcb.ac.b.aac.bcbb`.split(`.`),`abca`],expected:[[`a`,`aa`,`aaa`],[`abb`],[],[]],hidden:!0},{args:[[`x`,`yyx`,`xxxy`,`yyxx`,`yxxx`,`yyyxx`,`yyyyx`,`xyyxx`,`xxxx`,`xyyxy`,`yxyx`,`yxyyx`,`xxyyx`,`yyxy`,`xx`,`xyx`,`y`,`xy`,`xxxxy`,`yxyy`,`yy`,`yyxyy`,`yyy`,`xyxy`,`xyxyx`],`yxyx`],expected:[[`y`,`yxxx`,`yxyx`],[`yxxx`,`yxyx`,`yxyy`],[`yxyx`,`yxyy`,`yxyyx`],[`yxyx`]],hidden:!0}],compare:`exact`,hints:[`Filtering and sorting every word for every prefix works but repeats a lot of effort. All of the matches for a prefix live below one trie node.`,`Insert the words in sorted order. As a word passes through a node, append it to that node's suggestion list if the list has fewer than three entries.`,"Then walk `typed` letter by letter: each node you reach already holds its answer. Once a letter is missing, every later entry is empty."],solution:{javascript:`function autocomplete(words, typed) {
  const root = { children: new Map(), top: [] }
  // Sorted order means the first three words to pass a node are its three smallest matches.
  for (const word of [...words].sort()) {
    let node = root
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), top: [] })
      node = node.children.get(ch)
      if (node.top.length < 3) node.top.push(word)
    }
  }
  const out = []
  let node = root
  for (const ch of typed) {
    node = node ? node.children.get(ch) : undefined
    out.push(node ? [...node.top] : [])
  }
  return out
}
`,python:`class Node:
    def __init__(self):
        self.children = {}
        self.top = []        # up to three words below this node, alphabetical


def autocomplete(words, typed):
    root = Node()
    # Sorted order means the first three words to pass a node are its three smallest matches.
    for word in sorted(words):
        node = root
        for ch in word:
            node = node.children.setdefault(ch, Node())
            if len(node.top) < 3:
                node.top.append(word)
    out = []
    node = root
    for ch in typed:
        node = node.children.get(ch) if node else None
        out.append(list(node.top) if node else [])
    return out
`},explanation:"Every word that starts with a prefix sits in the subtree under that prefix's trie node. Inserting the words in alphabetical order lets each node keep its own top three as words pass through it, so answering the query is just a walk down `typed`, one node per letter. Sorting costs O(n log n) comparisons, building costs O(total letters), and each answer is read in O(1). A sort plus binary search for each prefix is a good alternative worth mentioning.",complexity:{time:`O(n log n + S + T) for n words with S letters in total and T typed letters`,space:`O(S)`}},{id:`wildcard-word-dictionary`,title:`Word Dictionary With Wildcards`,difficulty:`medium`,pattern:`Trie with depth-first search for wildcards`,topic:`swe-advanced-structures`,tags:[`trie`,`design`,`depth-first search`],prompt:'Build a word dictionary that supports wildcard search, then replay `ops` on it:\n\n- `["add", word]` stores a lowercase word.\n- `["search", pattern]` is `true` if some stored word has the same length as `pattern` and matches it letter by letter, where a `.` in the pattern matches any single letter.\n\nReturn the results of the `search` operations in order.',examples:[{input:`ops = [["add", "cat"], ["add", "cot"], ["add", "dog"], ["search", "c.t"], ["search", "..g"], ["search", "ca"], ["search", "d.t"]]`,output:`[true, true, false, false]`,explain:`"ca" is too short to match any stored word, and no three-letter word starts with d and ends with t.`},{input:`ops = [["search", "a"], ["add", "a"], ["search", "."], ["search", ".."]]`,output:`[false, true, false]`}],constraints:[`0 <= ops.length <= 10^4`,`1 <= word.length, pattern.length <= 25`,`Patterns contain lowercase letters and dots`],function:{javascript:`wordDictionaryOps`,python:`word_dictionary_ops`},params:[`ops`],starter:{javascript:`function wordDictionaryOps(ops) {
  const out = []
  for (const [op, text] of ops) {
    // op is "add" or "search"
  }
  return out
}
`,python:`def word_dictionary_ops(ops):
    out = []
    for op, text in ops:
        # op is "add" or "search"
        pass
    return out
`},tests:[{args:[[[`add`,`cat`],[`add`,`cot`],[`add`,`dog`],[`search`,`c.t`],[`search`,`..g`],[`search`,`ca`],[`search`,`d.t`]]],expected:[!0,!0,!1,!1]},{args:[[[`search`,`a`],[`add`,`a`],[`search`,`.`],[`search`,`..`]]],expected:[!1,!0,!1]},{args:[[[`add`,`bat`],[`add`,`bath`],[`search`,`bat.`],[`search`,`ba..`],[`search`,`...`],[`search`,`.....`]]],expected:[!0,!0,!0,!1]},{args:[[[`add`,`abc`],[`search`,`a.c`],[`search`,`.bc`],[`search`,`ab.`],[`search`,`a.d`],[`search`,`.b`]]],expected:[!0,!0,!0,!1,!1],hidden:!0},{args:[[[`search`,`...`]]],expected:[!1],hidden:!0},{args:[[[`add`,`xyz`],[`add`,`xya`],[`add`,`xba`],[`search`,`x.a`],[`search`,`.y.`],[`search`,`..b`]]],expected:[!0,!0,!1],hidden:!0},{args:[[[`search`,`.a.`],[`search`,`ab`],[`add`,`abca`],[`search`,`b`],[`add`,`ba`],[`search`,`b`],[`search`,`bbaa`],[`add`,`aa`],[`add`,`cc`],[`search`,`b.`],[`add`,`baa`],[`add`,`bcc`],[`add`,`abb`],[`search`,`cb..`],[`search`,`c`],[`search`,`c`],[`search`,`.`],[`search`,`..a`],[`search`,`.b`],[`add`,`bb`],[`search`,`.a.`],[`search`,`ca.`],[`search`,`b`],[`add`,`abb`],[`search`,`c`],[`search`,`bab`],[`search`,`.ba`],[`add`,`aacc`],[`add`,`bcb`],[`add`,`b`],[`add`,`ac`],[`search`,`.a`],[`add`,`aab`],[`add`,`cacb`],[`search`,`.cc`],[`search`,`a.`],[`search`,`.c`],[`add`,`bccc`],[`add`,`ccc`],[`add`,`bcc`]]],expected:[!1,!1,!1,!1,!1,!0,!1,!1,!1,!1,!0,!1,!0,!1,!1,!1,!1,!1,!0,!0,!0,!0],hidden:!0},{args:[[[`search`,`.`],[`search`,`a`],[`add`,`cbba`],[`add`,`cb`],[`search`,`b`],[`search`,`.a.`],[`add`,`b`],[`search`,`.ab`],[`search`,`aa.`],[`search`,`.b.`],[`search`,`c`],[`add`,`bbca`],[`add`,`ac`],[`search`,`b..`],[`add`,`cc`],[`add`,`ac`],[`add`,`bbc`],[`add`,`cb`],[`add`,`ccba`],[`search`,`a.`],[`search`,`..a.`],[`add`,`cba`],[`add`,`bbc`],[`search`,`aa`],[`search`,`.cb`],[`add`,`bcbb`],[`search`,`..c.`],[`search`,`.b..`],[`add`,`bbca`],[`search`,`.cc.`],[`search`,`c.`],[`add`,`aaac`],[`search`,`c`],[`add`,`caaa`],[`search`,`.`],[`search`,`a.ba`],[`add`,`cc`],[`add`,`aac`],[`search`,`a`],[`search`,`aa.b`]]],expected:[!1,!1,!1,!1,!1,!1,!1,!1,!1,!0,!1,!1,!1,!0,!0,!1,!0,!1,!0,!1,!1,!1],hidden:!0}],compare:`exact`,hints:[`Store the words in a trie. A pattern without dots is an ordinary trie search.`,`A dot means "any child". Write a recursive match(node, i) that handles letter i of the pattern starting from node.`,`For a dot, try every child and return true as soon as one branch matches. At the end of the pattern, the answer is the node's end-of-word flag.`],solution:{javascript:`function wordDictionaryOps(ops) {
  const root = { children: new Map(), end: false }
  // Does the rest of the pattern, from index i, match a word below node?
  const matches = (node, pattern, i) => {
    if (i === pattern.length) return node.end
    const ch = pattern[i]
    if (ch === '.') {
      for (const child of node.children.values()) {
        if (matches(child, pattern, i + 1)) return true
      }
      return false
    }
    const child = node.children.get(ch)
    return child !== undefined && matches(child, pattern, i + 1)
  }
  const out = []
  for (const [op, text] of ops) {
    if (op === 'add') {
      let node = root
      for (const ch of text) {
        if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), end: false })
        node = node.children.get(ch)
      }
      node.end = true
    } else {
      out.push(matches(root, text, 0))
    }
  }
  return out
}
`,python:`class Node:
    def __init__(self):
        self.children = {}
        self.end = False


def word_dictionary_ops(ops):
    root = Node()

    def matches(node, pattern, i):
        # Does the rest of the pattern, from index i, match a word below node?
        if i == len(pattern):
            return node.end
        ch = pattern[i]
        if ch == ".":
            return any(matches(child, pattern, i + 1) for child in node.children.values())
        child = node.children.get(ch)
        return child is not None and matches(child, pattern, i + 1)

    out = []
    for op, text in ops:
        if op == "add":
            node = root
            for ch in text:
                node = node.children.setdefault(ch, Node())
            node.end = True
        else:
            out.append(matches(root, text, 0))
    return out
`},explanation:`Adding is a normal trie insert. Searching walks the pattern: a letter follows one child, a dot branches into every child, and reaching the end of the pattern succeeds only on a node that ends a word, which also enforces the exact length. Without dots a search costs O(L). Each dot can multiply the branches by up to 26, so the worst case is O(26^d * L) for d dots, but the trie prunes every branch that no stored word follows.`,complexity:{time:`O(L) to add; O(L) to search without dots, up to O(26^d * L) with d dots`,space:`O(total letters added)`}},{id:`word-search-ii`,title:`Find All Words in a Letter Grid`,difficulty:`hard`,pattern:`Trie plus grid backtracking`,topic:`swe-advanced-structures`,tags:[`trie`,`backtracking`,`matrix`],prompt:"Given a grid of lowercase letters `board` and a list of distinct `words`, return every word that can be traced in the grid. You trace a word by starting on any cell and stepping to a horizontally or vertically adjacent cell for each next letter. A cell can be used at most once within the same word.\n\nReturn the found words in any order. Searching the grid separately for every word is too slow when the list is long: search for all of them in one pass.",examples:[{input:`board = [["s","e","e","n"],["t","a","r","e"],["o","r","d","s"],["p","e","n","t"]], words = ["seat", "star", "tore", "near", "rare", "stop", "dense"]`,output:`["seat", "star", "tore", "rare", "stop"]`,explain:`"seat" uses (0,0), (0,1), (1,1), (1,0). "near" and "dense" cannot be traced: no a sits next to an e that touches the n, and no e touches the d.`},{input:`board = [["a","b"],["c","d"]], words = ["abdc", "abcd", "acdb", "ab", "dd"]`,output:`["abdc", "acdb", "ab"]`,explain:`b and c are diagonal, so "abcd" cannot be traced, and "dd" would reuse the only d.`}],constraints:[`1 <= rows, cols <= 12`,`0 <= words.length <= 3 * 10^4`,`1 <= word.length <= 10`,`All letters are lowercase English letters`],function:{javascript:`findWords`,python:`find_words`},params:[`board`,`words`],starter:{javascript:`function findWords(board, words) {
  // your code here
}
`,python:`def find_words(board, words):
    # your code here
    pass
`},tests:[{args:[[[`s`,`e`,`e`,`n`],[`t`,`a`,`r`,`e`],[`o`,`r`,`d`,`s`],[`p`,`e`,`n`,`t`]],[`seat`,`star`,`tore`,`near`,`rare`,`stop`,`dense`]],expected:[`seat`,`star`,`tore`,`rare`,`stop`]},{args:[[[`a`,`b`],[`c`,`d`]],[`abdc`,`abcd`,`acdb`,`ab`,`dd`]],expected:[`abdc`,`acdb`,`ab`]},{args:[[[`a`]],[`a`,`aa`]],expected:[`a`],hidden:!0},{args:[[[`a`,`a`,`a`],[`a`,`a`,`a`]],[`aaa`,`aaaaaa`,`aaaaaaa`]],expected:[`aaa`,`aaaaaa`],hidden:!0},{args:[[[`x`,`y`]],[]],expected:[],hidden:!0},{args:[[[`c`,`a`,`t`],[`o`,`x`,`s`],[`d`,`o`,`g`]],[`cat`,`cats`,`cod`,`dog`,`dogs`,`god`,`cast`,`coat`]],expected:[`cat`,`cats`,`cod`,`dog`,`dogs`,`god`],hidden:!0},{args:[[[`e`,`t`,`t`,`b`,`t`],[`e`,`t`,`r`,`e`,`r`],[`r`,`e`,`a`,`a`,`b`],[`r`,`t`,`a`,`e`,`e`]],[`a`,`aert`,`ar`,`arar`,`atbrb`,`att`,`b`,`ba`,`bte`,`e`,`ea`,`ebbet`,`etaat`,`etb`,`r`,`rabrb`,`rer`,`rrr`,`rtrta`,`t`,`ta`,`tbebb`,`teaba`,`tra`,`ttebr`]],expected:[`a`,`aert`,`ar`,`b`,`ba`,`e`,`ea`,`r`,`rer`,`t`,`ta`,`tra`],hidden:!0}],compare:`unordered`,hints:[`Running the single-word search once per word repeats the same grid walks for words that share a prefix. Put all the words in a trie instead.`,`Start a depth-first search from every cell and carry the current trie node. Step into a neighbor only if the trie has a child for its letter, so dead prefixes stop immediately.`,`When you reach a node that ends a word, record the word and clear the mark so it is reported once. Mark cells as used while they are on the current path and restore them on the way back.`],solution:{javascript:`function findWords(board, words) {
  const root = {}
  for (const word of words) {
    let node = root
    for (const ch of word) {
      if (!node[ch]) node[ch] = {}
      node = node[ch]
    }
    node.$ = word // a word ends here
  }
  const rows = board.length
  const cols = board[0].length
  const found = []
  const dfs = (r, c, parent) => {
    const ch = board[r][c]
    const node = parent[ch]
    if (!node) return
    if (node.$ !== undefined) {
      found.push(node.$)
      delete node.$ // report each word once
    }
    board[r][c] = '#' // in use on this path
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr
      const nc = c + dc
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc] !== '#') dfs(nr, nc, node)
    }
    board[r][c] = ch
    if (Object.keys(node).length === 0) delete parent[ch] // nothing left to find below
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) dfs(r, c, root)
  }
  return found
}
`,python:`def find_words(board, words):
    root = {}
    for word in words:
        node = root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = word                    # a word ends here

    rows, cols = len(board), len(board[0])
    found = []

    def dfs(r, c, parent):
        ch = board[r][c]
        node = parent.get(ch)
        if node is None:
            return
        if "$" in node:
            found.append(node.pop("$"))     # report each word once
        board[r][c] = "#"                   # in use on this path
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] != "#":
                dfs(nr, nc, node)
        board[r][c] = ch
        if not node:
            parent.pop(ch)                  # nothing left to find below

    for r in range(rows):
        for c in range(cols):
            dfs(r, c, root)
    return found
`},explanation:`All words go into one trie, so a single depth-first search from each cell explores every word at once and abandons a path as soon as its letters stop being a prefix of any word. Cells on the current path are overwritten with # and restored afterward, the usual backtracking move. Removing a word's mark after finding it avoids duplicates, and deleting empty trie branches stops later searches from walking into finished areas.`,complexity:{time:`O(R * C * 4 * 3^(L - 1)) in the worst case for words up to length L`,space:`O(total letters in words)`}},{id:`redundant-connection`,title:`Redundant Connection`,difficulty:`medium`,pattern:`Union-find cycle detection`,topic:`swe-advanced-structures`,tags:[`union-find`,`graph`],prompt:"A network of `n` computers labeled `1` to `n` was cabled as a tree: every computer reachable from every other, with no loops. Then one extra cable was added between two computers that were not already directly connected.\n\nYou get all `n` cables as `edges`, a list of pairs `[a, b]`. Return the cable whose removal turns the network back into a tree. If more than one cable would work, return the one that appears last in `edges`.",examples:[{input:`edges = [[1, 2], [1, 3], [2, 3]]`,output:`[2, 3]`,explain:`Removing any of the three cables leaves a tree; [2, 3] comes last.`},{input:`edges = [[1, 2], [2, 3], [2, 4], [4, 5], [5, 3], [1, 6]]`,output:`[5, 3]`,explain:`The loop is 2-3-5-4-2. Of its cables, [5, 3] appears last.`}],constraints:[`3 <= n <= 1000`,`edges.length == n`,`1 <= a, b <= n and a != b`,`No cable is repeated`],function:{javascript:`findRedundantConnection`,python:`find_redundant_connection`},params:[`edges`],starter:{javascript:`function findRedundantConnection(edges) {
  // your code here
}
`,python:`def find_redundant_connection(edges):
    # your code here
    pass
`},tests:[{args:[[[1,2],[1,3],[2,3]]],expected:[2,3]},{args:[[[1,2],[2,3],[2,4],[4,5],[5,3],[1,6]]],expected:[5,3]},{args:[[[3,4],[1,2],[2,4],[1,3]]],expected:[1,3],hidden:!0},{args:[[[2,1],[3,1],[4,2],[1,4]]],expected:[1,4],hidden:!0},{args:[[[2,3],[1,3],[1,2]]],expected:[1,2],hidden:!0},{args:[[[1,4],[1,2],[2,3],[3,4],[4,5]]],expected:[3,4],hidden:!0},{args:[[[4,9],[5,7],[7,1],[4,7],[6,8],[8,4],[9,10],[4,3],[5,10],[5,2]]],expected:[5,10],hidden:!0},{args:[[[21,5],[19,10],[13,5],[1,5],[20,3],[17,4],[13,23],[25,5],[9,13],[6,14],[25,19],[23,12],[16,8],[5,18],[22,21],[22,11],[2,5],[14,17],[7,10],[5,16],[5,15],[6,20],[23,24],[16,14],[6,7]]],expected:[6,7],hidden:!0}],compare:`exact`,hints:[`Add the cables one at a time. The first cable whose two ends are already connected is the one that closes the loop.`,`Union-find answers "are a and b already connected?" in nearly O(1): compare find(a) and find(b), and union them if they differ.`,`Why is the first failing union the right answer even with the "appears last" rule? The only cables you could remove are the ones on the loop, and the loop is not complete until its last cable arrives.`],solution:{javascript:`function findRedundantConnection(edges) {
  const parent = Array.from({ length: edges.length + 1 }, (_, i) => i)
  const rank = new Array(edges.length + 1).fill(0)
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]] // path halving
      x = parent[x]
    }
    return x
  }
  for (const [a, b] of edges) {
    let ra = find(a)
    let rb = find(b)
    if (ra === rb) return [a, b] // already connected: this cable closes the loop
    if (rank[ra] < rank[rb]) [ra, rb] = [rb, ra]
    parent[rb] = ra // attach the shorter tree under the taller one
    if (rank[ra] === rank[rb]) rank[ra]++
  }
  return []
}
`,python:`def find_redundant_connection(edges):
    parent = list(range(len(edges) + 1))
    rank = [0] * (len(edges) + 1)

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]   # path halving
            x = parent[x]
        return x

    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return [a, b]                   # already connected: this cable closes the loop
        if rank[ra] < rank[rb]:
            ra, rb = rb, ra
        parent[rb] = ra                     # attach the shorter tree under the taller one
        if rank[ra] == rank[rb]:
            rank[ra] += 1
    return []
`},explanation:`Union-find with path halving and union by rank processes the cables in order. A union that finds both ends already in the same set means this cable closes a cycle. Exactly one cycle exists, the removable cables are exactly the cycle's cables, and the cycle only closes when the last of them arrives, so the first failed union is the cable that appears last among them.`,complexity:{time:`O(n * α(n)), effectively O(n)`,space:`O(n)`}},{id:`graph-valid-tree`,title:`Is It a Valid Tree?`,difficulty:`medium`,pattern:`Union-find, count the merges`,topic:`swe-advanced-structures`,tags:[`union-find`,`graph`],prompt:"You have `n` nodes labeled `0` to `n - 1` and a list of undirected `edges`. Return `true` if the edges join the nodes into one valid tree: every node can reach every other node, and there are no cycles. No edge is repeated and no edge joins a node to itself.",examples:[{input:`n = 5, edges = [[0, 1], [0, 2], [0, 3], [1, 4]]`,output:`true`},{input:`n = 5, edges = [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4]]`,output:`false`,explain:`1-2-3-1 is a cycle.`},{input:`n = 4, edges = [[0, 1], [1, 2], [2, 0]]`,output:`false`,explain:`Three edges for four nodes is the right count, but they form a cycle and node 3 is cut off.`}],constraints:[`1 <= n <= 2000`,`0 <= edges.length <= 5000`],function:{javascript:`validTree`,python:`valid_tree`},params:[`n`,`edges`],starter:{javascript:`function validTree(n, edges) {
  // your code here
}
`,python:`def valid_tree(n, edges):
    # your code here
    pass
`},tests:[{args:[5,[[0,1],[0,2],[0,3],[1,4]]],expected:!0},{args:[5,[[0,1],[1,2],[2,3],[1,3],[1,4]]],expected:!1},{args:[4,[[0,1],[1,2],[2,0]]],expected:!1},{args:[1,[]],expected:!0,hidden:!0},{args:[2,[]],expected:!1,hidden:!0},{args:[4,[[0,1],[2,3]]],expected:!1,hidden:!0},{args:[6,[[0,1],[1,2],[2,3],[3,4],[4,5]]],expected:!0,hidden:!0},{args:[12,[[5,7],[3,5],[4,8],[0,3],[4,6],[1,2],[8,9],[6,11],[1,4],[0,1],[4,10]]],expected:!0,hidden:!0},{args:[12,[[2,3],[1,6],[8,9],[1,10],[1,8],[0,11],[1,5],[0,1],[9,11],[2,4],[0,2]]],expected:!1,hidden:!0}],compare:`exact`,hints:[`A tree on n nodes has exactly n - 1 edges. That check alone is not enough (see the third example), but it rules out a lot.`,`With union-find, a union whose two ends already share a root means the edge closes a cycle.`,`If there are exactly n - 1 edges and none of them closes a cycle, every union merged two groups, so n groups became 1: the graph is connected.`],solution:{javascript:`function validTree(n, edges) {
  if (edges.length !== n - 1) return false
  const parent = Array.from({ length: n }, (_, i) => i)
  const rank = new Array(n).fill(0)
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]
      x = parent[x]
    }
    return x
  }
  for (const [a, b] of edges) {
    let ra = find(a)
    let rb = find(b)
    if (ra === rb) return false // this edge closes a cycle
    if (rank[ra] < rank[rb]) [ra, rb] = [rb, ra]
    parent[rb] = ra
    if (rank[ra] === rank[rb]) rank[ra]++
  }
  return true // n - 1 successful merges leave one group
}
`,python:`def valid_tree(n, edges):
    if len(edges) != n - 1:
        return False
    parent = list(range(n))
    rank = [0] * n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return False                # this edge closes a cycle
        if rank[ra] < rank[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        if rank[ra] == rank[rb]:
            rank[ra] += 1
    return True                         # n - 1 successful merges leave one group
`},explanation:`A tree needs exactly n - 1 edges, so any other count fails immediately. With that count, each union either merges two groups or reveals a cycle. If all n - 1 unions succeed, the number of groups dropped from n to 1, so the graph is connected and acyclic. A DFS that checks for revisits and counts reached nodes is an equally good answer.`,complexity:{time:`O(n * α(n))`,space:`O(n)`}},{id:`satisfiable-equations`,title:`Satisfiable Equality Equations`,difficulty:`medium`,pattern:`Union-find: merge first, then check`,topic:`swe-advanced-structures`,tags:[`union-find`,`graph`,`string`],prompt:'Each string in `equations` has four characters and looks like `"a==b"` or `"a!=b"`, where the letters are single lowercase variable names (the two letters may be the same). Return `true` if you can give every variable an integer so that all of the equations hold at once.',examples:[{input:`equations = ["p==q", "q==r", "p!=r"]`,output:`false`,explain:`p equals q and q equals r, so p must equal r.`},{input:`equations = ["a==b", "c!=b", "c==d"]`,output:`true`,explain:`For example a = b = 1 and c = d = 2.`}],constraints:[`1 <= equations.length <= 500`,`Every equation is 4 characters: letter, "==" or "!=", letter`],function:{javascript:`equationsPossible`,python:`equations_possible`},params:[`equations`],starter:{javascript:`function equationsPossible(equations) {
  // your code here
}
`,python:`def equations_possible(equations):
    # your code here
    pass
`},tests:[{args:[[`p==q`,`q==r`,`p!=r`]],expected:!1},{args:[[`a==b`,`c!=b`,`c==d`]],expected:!0},{args:[[`a!=a`]],expected:!1,hidden:!0},{args:[[`a!=b`,`b!=c`,`c!=a`]],expected:!0,hidden:!0},{args:[[`a==b`,`c==d`,`b==c`,`a!=d`]],expected:!1,hidden:!0},{args:[[`c==c`,`f!=a`,`a==b`,`b!=f`]],expected:!0,hidden:!0},{args:[[`z==a`,`y==z`,`x==y`,`w==x`,`a!=v`]],expected:!0,hidden:!0},{args:[[`a==b`,`b==c`,`c==d`,`d==e`,`e==f`,`f!=a`]],expected:!1,hidden:!0},{args:[[`x!=y`,`y==z`,`z==x`]],expected:!1,hidden:!0}],compare:`exact`,hints:[`Equalities chain together: every variable linked by == ends up in one group that must share a value.`,`Make one pass that unions the two sides of every "==" equation, using 26 slots for the letters.`,`Then make a second pass over the "!=" equations. If both sides have the same root, the equations contradict each other. Order matters: checking a != before all the == are merged can miss a contradiction.`],solution:{javascript:`function equationsPossible(equations) {
  const parent = Array.from({ length: 26 }, (_, i) => i)
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]
      x = parent[x]
    }
    return x
  }
  const id = (ch) => ch.charCodeAt(0) - 97
  for (const eq of equations) {
    if (eq[1] === '=') parent[find(id(eq[0]))] = find(id(eq[3]))
  }
  for (const eq of equations) {
    if (eq[1] === '!' && find(id(eq[0])) === find(id(eq[3]))) return false
  }
  return true
}
`,python:`def equations_possible(equations):
    parent = list(range(26))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def idx(ch):
        return ord(ch) - ord("a")

    for eq in equations:                # pass 1: merge everything that must be equal
        if eq[1] == "=":
            parent[find(idx(eq[0]))] = find(idx(eq[3]))
    for eq in equations:                # pass 2: no "!=" may join one group
        if eq[1] == "!" and find(idx(eq[0])) == find(idx(eq[3])):
            return False
    return True
`},explanation:`Equality is transitive, so the == equations split the letters into groups that must share a value, which is exactly what union-find builds. Once every group is final, an != equation is impossible only when both sides landed in the same group. Any assignment that gives each group its own number satisfies the rest. With only 26 letters the sets stay tiny, so plain parent links are enough here.`,complexity:{time:`O(E) for E equations (26 letters keep each find short)`,space:`O(1): 26 parent slots`}}],Me={set:q,title:J,description:Y,challenges:X},Ne=e({challenges:()=>$,default:()=>Pe,set:()=>Z,title:()=>Q}),Z=`two-pointers`,Q=`Two pointers`,$=[{id:`valid-palindrome`,title:`Valid Palindrome`,difficulty:`easy`,pattern:`Converging pointers`,topic:`swe-two-pointers`,tags:[`string`,`two pointers`],prompt:"A phrase counts as a palindrome if, after turning uppercase letters into lowercase and dropping every character that is not a letter or a digit, it reads the same forward and backward.\n\nGiven a string `s` of printable ASCII characters, return `true` if it is a palindrome under this rule and `false` otherwise. Try to use O(1) extra space.",examples:[{input:`s = "A man, a plan, a canal: Panama"`,output:`true`,explain:`Cleaned, it is "amanaplanacanalpanama".`},{input:`s = "race a car"`,output:`false`,explain:`Cleaned, it is "raceacar", which reversed is "racaecar".`}],constraints:[`1 <= s.length <= 2 * 10^5`,`s contains printable ASCII characters`],function:{javascript:`isPalindrome`,python:`is_palindrome`},params:[`s`],starter:{javascript:`function isPalindrome(s) {
  // your code here
}
`,python:`def is_palindrome(s):
    # your code here
    pass
`},tests:[{args:[`A man, a plan, a canal: Panama`],expected:!0},{args:[`race a car`],expected:!1},{args:[` `],expected:!0},{args:[`0P`],expected:!1,hidden:!0},{args:[`ab_a`],expected:!0,hidden:!0},{args:[`.,`],expected:!0,hidden:!0},{args:[`No 'x' in Nixon`],expected:!0,hidden:!0},{args:[`Was it a car or a cat I saw?`],expected:!0,hidden:!0},{args:[`abcd dcbX`],expected:!1,hidden:!0}],compare:`exact`,hints:[`Put one pointer at each end and move them toward each other.`,`Before comparing, move each pointer past characters that are not letters or digits, without letting the pointers cross.`,`Compare lowercase versions. Digits count: "0P" is not a palindrome.`],solution:{javascript:`function isPalindrome(s) {
  const isAlnum = (ch) => /[a-z0-9]/i.test(ch)
  let lo = 0
  let hi = s.length - 1
  while (lo < hi) {
    while (lo < hi && !isAlnum(s[lo])) lo++
    while (lo < hi && !isAlnum(s[hi])) hi--
    if (s[lo].toLowerCase() !== s[hi].toLowerCase()) return false
    lo++
    hi--
  }
  return true
}
`,python:`def is_palindrome(s):
    lo, hi = 0, len(s) - 1
    while lo < hi:
        while lo < hi and not s[lo].isalnum():
            lo += 1
        while lo < hi and not s[hi].isalnum():
            hi -= 1
        if s[lo].lower() != s[hi].lower():
            return False
        lo += 1
        hi -= 1
    return True
`},explanation:`Converging pointers compare characters from both ends, skipping anything that is not a letter or digit. Each skip loop is guarded by lo < hi so a string with no letters cannot push a pointer out of range. No cleaned copy is built, so extra space is O(1).`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`two-sum-sorted`,title:`Two Sum on a Sorted Array`,difficulty:`easy`,pattern:`Converging pointers`,topic:`swe-two-pointers`,tags:[`array`,`two pointers`],prompt:"Given an array `nums` sorted in non-decreasing order and an integer `target`, return the indexes `[i, j]` with `i < j` of the two numbers that add up to `target`.\n\nExactly one answer exists, and you may not use the same element twice. Use only O(1) extra space.",examples:[{input:`nums = [2, 7, 11, 15], target = 9`,output:`[0, 1]`,explain:`2 + 7 = 9`},{input:`nums = [1, 3, 4, 6, 8, 11], target = 10`,output:`[2, 3]`,explain:`4 + 6 = 10`}],constraints:[`2 <= nums.length <= 3 * 10^4`,`nums is sorted in non-decreasing order`,`Exactly one valid answer exists`],function:{javascript:`twoSumSorted`,python:`two_sum_sorted`},params:[`nums`,`target`],starter:{javascript:`function twoSumSorted(nums, target) {
  // your code here
}
`,python:`def two_sum_sorted(nums, target):
    # your code here
    pass
`},tests:[{args:[[2,7,11,15],9],expected:[0,1]},{args:[[1,3,4,6,8,11],10],expected:[2,3]},{args:[[-3,-1,0,2,5],-4],expected:[0,1]},{args:[[1,2],3],expected:[0,1],hidden:!0},{args:[[-5,-2,0,0,3,9],0],expected:[2,3],hidden:!0},{args:[[2,3,4],6],expected:[0,2],hidden:!0},{args:[[0,2,5,7,13,21],18],expected:[2,4],hidden:!0}],compare:`exact`,hints:[`Start with one pointer at each end of the array.`,`If the sum is too small, which pointer can make it bigger? If it is too big, which one can make it smaller?`,`Each move discards an element that cannot be in any remaining pair. Stop when the pointers meet.`],solution:{javascript:`function twoSumSorted(nums, target) {
  let lo = 0
  let hi = nums.length - 1
  while (lo < hi) {
    const total = nums[lo] + nums[hi]
    if (total === target) return [lo, hi]
    if (total < target) lo++
    else hi--
  }
  return []
}
`,python:`def two_sum_sorted(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        total = nums[lo] + nums[hi]
        if total == target:
            return [lo, hi]
        if total < target:
            lo += 1
        else:
            hi -= 1
    return []
`},explanation:`Sorted order makes moves predictable: a sum that is too small means nums[lo] is too small for every remaining partner, so lo moves right; a sum that is too big eliminates nums[hi]. Each step discards one element, so the scan is linear and needs no extra memory.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`three-sum`,title:`3Sum`,difficulty:`medium`,pattern:`Sort then sweep`,topic:`swe-two-pointers`,tags:[`array`,`two pointers`,`sorting`],prompt:"Given an integer array `nums`, return every unique triple of values `[a, b, c]` taken from three different positions such that `a + b + c == 0`.\n\nThe answer must not contain the same triple twice. Triples, and the values inside each triple, may be in any order.",examples:[{input:`nums = [-1, 0, 1, 2, -1, -4]`,output:`[[-1, -1, 2], [-1, 0, 1]]`,explain:`The two -1s are different positions, so [-1, -1, 2] is allowed.`},{input:`nums = [0, 0, 0, 0]`,output:`[[0, 0, 0]]`,explain:`Many position choices give the same triple; report it once.`}],constraints:[`0 <= nums.length <= 3000`,`-10^5 <= nums[i] <= 10^5`],function:{javascript:`threeSum`,python:`three_sum`},params:[`nums`],starter:{javascript:`function threeSum(nums) {
  // your code here
}
`,python:`def three_sum(nums):
    # your code here
    pass
`},tests:[{args:[[-1,0,1,2,-1,-4]],expected:[[-1,-1,2],[-1,0,1]]},{args:[[0,1,1]],expected:[]},{args:[[0,0,0,0]],expected:[[0,0,0]]},{args:[[-2,0,1,1,2]],expected:[[-2,0,2],[-2,1,1]],hidden:!0},{args:[[3,-2,1,0]],expected:[],hidden:!0},{args:[[1,-1]],expected:[],hidden:!0},{args:[[-1,0,1,0]],expected:[[-1,0,1]],hidden:!0},{args:[[-4,-2,-2,-2,0,1,2,2,2,3,3,4,4,6,6]],expected:[[-4,-2,6],[-4,0,4],[-4,1,3],[-4,2,2],[-2,-2,4],[-2,0,2]],hidden:!0}],compare:`unordered-deep`,hints:[`Sort the array. Then, for each first value nums[i], you need a pair in the rest that sums to -nums[i].`,`Find that pair with converging pointers on nums[i + 1:].`,`Skip a first value equal to nums[i - 1], and after recording a triple, move lo past values equal to the one just used.`],solution:{javascript:`function threeSum(nums) {
  nums.sort((a, b) => a - b)
  const result = []
  const n = nums.length
  for (let i = 0; i < n - 2; i++) {
    if (nums[i] > 0) break
    if (i > 0 && nums[i] === nums[i - 1]) continue
    let lo = i + 1
    let hi = n - 1
    while (lo < hi) {
      const total = nums[i] + nums[lo] + nums[hi]
      if (total < 0) lo++
      else if (total > 0) hi--
      else {
        result.push([nums[i], nums[lo], nums[hi]])
        lo++
        hi--
        while (lo < hi && nums[lo] === nums[lo - 1]) lo++
      }
    }
  }
  return result
}
`,python:`def three_sum(nums):
    nums.sort()
    result = []
    n = len(nums)
    for i in range(n - 2):
        if nums[i] > 0:
            break
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        lo, hi = i + 1, n - 1
        while lo < hi:
            total = nums[i] + nums[lo] + nums[hi]
            if total < 0:
                lo += 1
            elif total > 0:
                hi -= 1
            else:
                result.append([nums[i], nums[lo], nums[hi]])
                lo += 1
                hi -= 1
                while lo < hi and nums[lo] == nums[lo - 1]:
                    lo += 1
    return result
`},explanation:`Sorting lets each first value turn the rest into a pair-sum sweep. Duplicates are skipped in two places: equal first values (compare with the previous one, so the first copy is still used) and equal lo values after a match. The early break works because a positive first value means every later value is positive too. In JavaScript, remember the numeric comparator, since the default sort compares as strings.`,complexity:{time:`O(n^2)`,space:`O(1) extra besides the output and the sort`}},{id:`container-with-most-water`,title:`Container With Most Water`,difficulty:`medium`,pattern:`Converging pointers, greedy elimination`,topic:`swe-two-pointers`,tags:[`array`,`two pointers`,`greedy`],prompt:"You are given an array `height` where `height[i]` is the height of a vertical line drawn at position `i`. Any two lines, together with the x-axis, form a container. The water it holds is the shorter line's height times the distance between the lines.\n\nReturn the largest amount of water any container can hold. Aim for O(n).",examples:[{input:`height = [1, 8, 6, 2, 5, 4, 8, 3, 7]`,output:`49`,explain:`Lines at positions 1 and 8: min(8, 7) * 7 = 49.`},{input:`height = [1, 1]`,output:`1`,explain:`The only container: 1 * 1.`}],constraints:[`2 <= height.length <= 10^5`,`0 <= height[i] <= 10^4`],function:{javascript:`maxArea`,python:`max_area`},params:[`height`],starter:{javascript:`function maxArea(height) {
  // your code here
}
`,python:`def max_area(height):
    # your code here
    pass
`},tests:[{args:[[1,8,6,2,5,4,8,3,7]],expected:49},{args:[[1,1]],expected:1},{args:[[4,3,2,1,4]],expected:16},{args:[[1,2,1]],expected:2,hidden:!0},{args:[[2,3,4,5,18,17,6]],expected:17,hidden:!0},{args:[[1,2,4,3]],expected:4,hidden:!0},{args:[[5,5,5,5,5]],expected:20,hidden:!0},{args:[[0,0]],expected:0,hidden:!0}],compare:`exact`,hints:[`Start with the widest container: one pointer at each end.`,`The shorter line caps the water level. Can any narrower container that keeps the shorter line do better?`,`Record the area, then move the pointer at the shorter line inward. Repeat until the pointers meet.`],solution:{javascript:`function maxArea(height) {
  let lo = 0
  let hi = height.length - 1
  let best = 0
  while (lo < hi) {
    const area = Math.min(height[lo], height[hi]) * (hi - lo)
    best = Math.max(best, area)
    if (height[lo] < height[hi]) lo++
    else hi--
  }
  return best
}
`,python:`def max_area(height):
    lo, hi = 0, len(height) - 1
    best = 0
    while lo < hi:
        area = min(height[lo], height[hi]) * (hi - lo)
        best = max(best, area)
        if height[lo] < height[hi]:
            lo += 1
        else:
            hi -= 1
    return best
`},explanation:`Start wide and shrink. Every remaining container is narrower, and any that keeps the shorter line is capped at its height, so the shorter line cannot be in a better container and can be discarded. With equal heights, either side may move. One pass, constant space.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`remove-duplicates-sorted`,title:`Remove Duplicates From a Sorted Array`,difficulty:`easy`,pattern:`Read and write pointers`,topic:`swe-two-pointers`,tags:[`array`,`two pointers`,`in-place`],prompt:"Given an integer array `nums` sorted in non-decreasing order, remove the duplicates in place so that each value appears once, keeping the original order, and return the number of unique values `k`.\n\nAfter your function runs, the first `k` slots of `nums` must hold the unique values. What is left in the slots after them does not matter. Use O(1) extra space: no second array. The tests check the returned `k`, but write it the way an interviewer expects, with `nums` updated in place.",examples:[{input:`nums = [1, 1, 2]`,output:`2`,explain:`nums starts with [1, 2, ...].`},{input:`nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]`,output:`5`,explain:`nums starts with [0, 1, 2, 3, 4, ...].`}],constraints:[`0 <= nums.length <= 3 * 10^4`,`nums is sorted in non-decreasing order`],function:{javascript:`removeDuplicates`,python:`remove_duplicates`},params:[`nums`],starter:{javascript:`function removeDuplicates(nums) {
  // your code here: update nums in place, return k
}
`,python:`def remove_duplicates(nums):
    # your code here: update nums in place, return k
    pass
`},tests:[{args:[[1,1,2]],expected:2},{args:[[0,0,1,1,1,2,2,3,3,4]],expected:5},{args:[[]],expected:0},{args:[[7]],expected:1,hidden:!0},{args:[[-3,-3,-3]],expected:1,hidden:!0},{args:[[1,2,3,4]],expected:4,hidden:!0},{args:[[-1,0,0,0,3,3]],expected:3,hidden:!0}],compare:`exact`,hints:[`Duplicates in a sorted array sit next to each other.`,`Keep a write index for where the next unique value goes, and scan with a read index.`,`A value is new when it differs from the last value you kept, nums[write - 1]. Handle the empty array first.`],solution:{javascript:`function removeDuplicates(nums) {
  if (nums.length === 0) return 0
  let write = 1
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[write - 1]) {
      nums[write] = nums[read]
      write++
    }
  }
  return write
}
`,python:`def remove_duplicates(nums):
    if not nums:
        return 0
    write = 1
    for read in range(1, len(nums)):
        if nums[read] != nums[write - 1]:
            nums[write] = nums[read]
            write += 1
    return write
`},explanation:`The invariant is that nums[:write] holds the unique values seen so far. Because the array is sorted, a value is new exactly when it differs from the last kept value; copy it to nums[write] and advance. write ends as the count of unique values.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`trapping-rain-water`,title:`Trapping Rain Water`,difficulty:`hard`,pattern:`Converging pointers with running maximums`,topic:`swe-two-pointers`,tags:[`array`,`two pointers`],prompt:`Each value in \`heights\` is the height of a bar of width 1, and the bars stand side by side. After heavy rain, water collects in the dips between bars. Return the total units of water held.

Aim for O(n) time and O(1) extra space.`,examples:[{input:`heights = [3, 0, 2, 0, 4]`,output:`7`,explain:`Water rises to height 3 between the walls 3 and 4: 3 + 1 + 3 units above the three inner bars.`},{input:`heights = [0, 2, 0, 3, 1, 0, 1, 4, 2, 2, 1]`,output:`9`}],constraints:[`0 <= heights.length <= 2 * 10^4`,`0 <= heights[i] <= 10^5`],function:{javascript:`trapWater`,python:`trap_water`},params:[`heights`],starter:{javascript:`function trapWater(heights) {
  // your code here
}
`,python:`def trap_water(heights):
    # your code here
    pass
`},tests:[{args:[[3,0,2,0,4]],expected:7},{args:[[0,2,0,3,1,0,1,4,2,2,1]],expected:9},{args:[[]],expected:0,hidden:!0},{args:[[4]],expected:0,hidden:!0},{args:[[1,2,3,4]],expected:0,hidden:!0},{args:[[4,3,2,1]],expected:0,hidden:!0},{args:[[2,0,2]],expected:2,hidden:!0},{args:[[5,1,1,1,5]],expected:12,hidden:!0},{args:[[0,0,0]],expected:0,hidden:!0},{args:[[1,5,6,0,4,5,7,9,4,7,7,8,9,7,2,9,7,0,8,3]],expected:37,hidden:!0}],compare:`exact`,hints:["The water above bar i rises to the lower of the tallest bar on its left and the tallest bar on its right (counting bar i itself), so it holds `min(maxLeft, maxRight) - heights[i]`.","Two arrays of running maximums give O(n) time and O(n) space. To drop the arrays, move two pointers inward from both ends and track `leftMax` and `rightMax`.","Move the side with the lower bar. If `heights[left] < heights[right]`, the right side already has a wall at least that tall, so the water at `left` is decided by `leftMax` alone."],solution:{javascript:`function trapWater(heights) {
  let left = 0
  let right = heights.length - 1
  let leftMax = 0
  let rightMax = 0
  let water = 0
  while (left < right) {
    if (heights[left] < heights[right]) {
      // A wall at least this tall waits on the right, so leftMax decides the level here.
      leftMax = Math.max(leftMax, heights[left])
      water += leftMax - heights[left]
      left++
    } else {
      rightMax = Math.max(rightMax, heights[right])
      water += rightMax - heights[right]
      right--
    }
  }
  return water
}
`,python:`def trap_water(heights):
    left, right = 0, len(heights) - 1
    left_max = right_max = 0
    water = 0
    while left < right:
        if heights[left] < heights[right]:
            # A wall at least this tall waits on the right, so left_max decides the level here.
            left_max = max(left_max, heights[left])
            water += left_max - heights[left]
            left += 1
        else:
            right_max = max(right_max, heights[right])
            water += right_max - heights[right]
            right -= 1
    return water
`},explanation:`The level above a bar is min(tallest on the left, tallest on the right). With two pointers you only need the smaller of those two: when heights[left] < heights[right], some bar on the right is at least as tall as anything seen on the left, so the level at left is exactly leftMax. Each step settles one bar, so the scan is O(n) with four variables. A monotonic stack that fills water layer by layer is another O(n) answer.`,complexity:{time:`O(n)`,space:`O(1)`}}],Pe={set:Z,title:Q,challenges:$},Fe=e({challenges:()=>ze,default:()=>Be,description:()=>Re,order:()=>0,set:()=>Ie,title:()=>Le}),Ie=`warmups`,Le=`Warm-ups`,Re=`Short problems that build confidence with loops, strings, arrays and maps before the interview patterns.`,ze=[{id:`fizzbuzz-list`,title:`FizzBuzz`,difficulty:`easy`,pattern:`Loops and conditions`,topic:`loops-functions`,tags:[`loop`,`modulo`],prompt:'Return a list of strings for every number from `1` to `n`, in order.\n\nFor each number `i`:\n- if `i` divides evenly by both 3 and 5, use `"FizzBuzz"`\n- if it divides evenly by 3 only, use `"Fizz"`\n- if it divides evenly by 5 only, use `"Buzz"`\n- otherwise use the number itself as a string, like `"7"`\n\nIf `n` is 0, return an empty list.',examples:[{input:`n = 5`,output:`["1", "2", "Fizz", "4", "Buzz"]`,explain:`3 becomes "Fizz" and 5 becomes "Buzz".`},{input:`n = 15`,output:`["1", "2", "Fizz", ..., "14", "FizzBuzz"]`,explain:`15 divides by both 3 and 5.`}],constraints:[`0 <= n <= 1000`],function:{javascript:`fizzBuzz`,python:`fizz_buzz`},params:[`n`],starter:{javascript:`function fizzBuzz(n) {
  // your code here
}
`,python:`def fizz_buzz(n):
    # your code here
    pass
`},tests:[{args:[5],expected:[`1`,`2`,`Fizz`,`4`,`Buzz`]},{args:[15],expected:[`1`,`2`,`Fizz`,`4`,`Buzz`,`Fizz`,`7`,`8`,`Fizz`,`Buzz`,`11`,`Fizz`,`13`,`14`,`FizzBuzz`]},{args:[1],expected:[`1`],hidden:!0},{args:[0],expected:[],hidden:!0},{args:[3],expected:[`1`,`2`,`Fizz`],hidden:!0},{args:[16],expected:[`1`,`2`,`Fizz`,`4`,`Buzz`,`Fizz`,`7`,`8`,`Fizz`,`Buzz`,`11`,`Fizz`,`13`,`14`,`FizzBuzz`,`16`],hidden:!0}],hints:["Loop from 1 up to and including `n`, and build the list as you go.",`Check the "both" case first. If you check 3 before 15, a number like 15 stops at "Fizz".`,"`i % 3 === 0` (in Python `i % 3 == 0`) is true when `i` divides evenly by 3. Turn a number into text with `String(i)` or `str(i)`."],solution:{javascript:`function fizzBuzz(n) {
  const result = []
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push('FizzBuzz')
    else if (i % 3 === 0) result.push('Fizz')
    else if (i % 5 === 0) result.push('Buzz')
    else result.push(String(i))
  }
  return result
}
`,python:`def fizz_buzz(n):
    result = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            result.append('FizzBuzz')
        elif i % 3 == 0:
            result.append('Fizz')
        elif i % 5 == 0:
            result.append('Buzz')
        else:
            result.append(str(i))
    return result
`},explanation:"Walk the numbers once and pick a word for each. Order matters: a number divisible by 15 is also divisible by 3, so test the combined case before the single ones. Checking `i % 15` works because 3 and 5 share no factors.",complexity:{time:`O(n)`,space:`O(n) for the output`}},{id:`reverse-a-string`,title:`Reverse a string`,difficulty:`easy`,pattern:`Loops over strings`,topic:`javascript-basics`,tags:[`string`,`loop`],prompt:`Return the string \`s\` with its characters in reverse order.

Try it with a loop that walks the string from the end, rather than a built-in reverse. It is good practice with indexes.`,examples:[{input:`s = "hello"`,output:`"olleh"`},{input:`s = "Recurse"`,output:`"esruceR"`,explain:`Capital letters stay capital, they just move.`}],constraints:[`0 <= s.length <= 1000`,"`s` contains letters, digits, spaces and punctuation"],function:{javascript:`reverseString`,python:`reverse_string`},params:[`s`],starter:{javascript:`function reverseString(s) {
  // your code here
}
`,python:`def reverse_string(s):
    # your code here
    pass
`},tests:[{args:[`hello`],expected:`olleh`},{args:[`Recurse`],expected:`esruceR`},{args:[``],expected:``,hidden:!0},{args:[`a`],expected:`a`,hidden:!0},{args:[`racecar`],expected:`racecar`,hidden:!0},{args:[`ab cd!`],expected:`!dc ba`,hidden:!0}],hints:["The last character is at index `s.length - 1` (in Python `len(s) - 1`).",`Start an empty result string, then loop the index down to 0 and add each character to the result.`],solution:{javascript:`function reverseString(s) {
  let result = ''
  for (let i = s.length - 1; i >= 0; i--) {
    result += s[i]
  }
  return result
}
`,python:`def reverse_string(s):
    result = ''
    for i in range(len(s) - 1, -1, -1):
        result += s[i]
    return result
`},explanation:"Walk the indexes from the last one down to 0 and append each character. Built-in shortcuts do the same thing: `s.split('').reverse().join('')` in JavaScript and the slice `s[::-1]` in Python. Building a string with `+=` is fine at this size; for very long strings, collect characters in a list and join once.",complexity:{time:`O(n)`,space:`O(n)`}},{id:`letters-palindrome`,title:`Palindrome check`,difficulty:`easy`,pattern:`Two pointers`,topic:`javascript-basics`,tags:[`string`,`two pointers`],prompt:"A palindrome reads the same forwards and backwards. Return `true` (in Python `True`) if `s` is a palindrome when you only look at its letters, and `false` otherwise.\n\nOnly the letters a to z count, and case does not matter. Ignore spaces, digits and punctuation. An empty string counts as a palindrome.",examples:[{input:`s = "racecar"`,output:`true`},{input:`s = "A man, a plan, a canal: Panama"`,output:`true`,explain:`The letters are "amanaplanacanalpanama", which reads the same both ways.`},{input:`s = "hello"`,output:`false`}],constraints:[`0 <= s.length <= 10^4`,"`s` contains only plain ASCII characters"],function:{javascript:`isPalindrome`,python:`is_palindrome`},params:[`s`],starter:{javascript:`function isPalindrome(s) {
  // your code here
}
`,python:`def is_palindrome(s):
    # your code here
    pass
`},tests:[{args:[`racecar`],expected:!0},{args:[`A man, a plan, a canal: Panama`],expected:!0},{args:[`hello`],expected:!1},{args:[``],expected:!0,hidden:!0},{args:[`No lemon, no melon`],expected:!0,hidden:!0},{args:[`ab`],expected:!1,hidden:!0},{args:[`Was it a car or a cat I saw?`],expected:!0,hidden:!0},{args:[`a1b2a`],expected:!0,hidden:!0},{args:[`abca`],expected:!1,hidden:!0}],hints:[`First decide which characters count: lowercase each one and keep it only if it is between "a" and "z".`,`Compare the first kept letter with the last, then move both ends inward. Any mismatch means it is not a palindrome.`],solution:{javascript:`function isPalindrome(s) {
  const letters = []
  for (const ch of s.toLowerCase()) {
    if (ch >= 'a' && ch <= 'z') letters.push(ch)
  }
  let left = 0
  let right = letters.length - 1
  while (left < right) {
    if (letters[left] !== letters[right]) return false
    left++
    right--
  }
  return true
}
`,python:`def is_palindrome(s):
    letters = [ch for ch in s.lower() if 'a' <= ch <= 'z']
    left, right = 0, len(letters) - 1
    while left < right:
        if letters[left] != letters[right]:
            return False
        left += 1
        right -= 1
    return True
`},explanation:`Clean the input first: lowercase it and keep only the letters. Then use two pointers, one at each end, and walk them toward the middle comparing as you go. You can skip the cleaned copy by moving each pointer past non-letters in place, which saves memory.`,complexity:{time:`O(n)`,space:`O(n) for the cleaned letters (O(1) with in-place pointers)`}},{id:`largest-number-no-builtins`,title:`Largest number`,difficulty:`easy`,pattern:`Running best`,topic:`loops-functions`,tags:[`array`,`loop`],prompt:"Return the largest number in the array `nums`.\n\nDo it with a loop, without built-in helpers like `Math.max` in JavaScript or `max` in Python. `nums` always has at least one number, and the numbers can be negative.",examples:[{input:`nums = [3, 7, 2]`,output:`7`},{input:`nums = [-5, -2, -9]`,output:`-2`,explain:`Every number is negative, so the answer is too.`}],constraints:[`1 <= nums.length <= 10^4`,`-10^9 <= nums[i] <= 10^9`],function:{javascript:`findMax`,python:`find_max`},params:[`nums`],starter:{javascript:`function findMax(nums) {
  // your code here
}
`,python:`def find_max(nums):
    # your code here
    pass
`},tests:[{args:[[3,7,2]],expected:7},{args:[[-5,-2,-9]],expected:-2},{args:[[4]],expected:4,hidden:!0},{args:[[1,1,1]],expected:1,hidden:!0},{args:[[10,9,8,7]],expected:10,hidden:!0},{args:[[-1,0,5,5,3]],expected:5,hidden:!0}],hints:[`Keep a "best so far" variable and update it whenever you see something bigger.`,'Start "best so far" at the first element, not at 0. What would starting at 0 return for `[-5, -2, -9]`?'],solution:{javascript:`function findMax(nums) {
  let best = nums[0]
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > best) best = nums[i]
  }
  return best
}
`,python:`def find_max(nums):
    best = nums[0]
    for n in nums[1:]:
        if n > best:
            best = n
    return best
`},explanation:`Scan once, remembering the largest value seen so far. Seeding it with the first element (rather than 0 or some guess) makes it correct for all-negative arrays. This "running best" idea shows up again in many harder problems.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`count-the-vowels`,title:`Count the vowels`,difficulty:`easy`,pattern:`Counting`,topic:`python-basics`,tags:[`string`,`loop`],prompt:"Return how many vowels the string `s` contains. The vowels are a, e, i, o and u, in lowercase or uppercase. The letter y does not count.",examples:[{input:`s = "hello"`,output:`2`,explain:`e and o.`},{input:`s = "Recurse"`,output:`3`}],constraints:[`0 <= s.length <= 10^4`],function:{javascript:`countVowels`,python:`count_vowels`},params:[`s`],starter:{javascript:`function countVowels(s) {
  // your code here
}
`,python:`def count_vowels(s):
    # your code here
    pass
`},tests:[{args:[`hello`],expected:2},{args:[`Recurse`],expected:3},{args:[``],expected:0,hidden:!0},{args:[`rhythm`],expected:0,hidden:!0},{args:[`AEIOU aeiou`],expected:10,hidden:!0},{args:[`Why so serious?`],expected:5,hidden:!0}],hints:['Put the vowels in one string, `"aeiou"`, and check whether each character is in it.',`Lowercase each character before checking so "A" and "a" both count.`],solution:{javascript:`function countVowels(s) {
  const vowels = 'aeiou'
  let count = 0
  for (const ch of s.toLowerCase()) {
    if (vowels.includes(ch)) count++
  }
  return count
}
`,python:`def count_vowels(s):
    vowels = 'aeiou'
    count = 0
    for ch in s.lower():
        if ch in vowels:
            count += 1
    return count
`},explanation:`One pass with a counter. Lowercasing first means you only compare against five letters. For a long list of allowed characters, a set gives faster membership checks than a string, but for five letters either is fine.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`digit-sum`,title:`Sum of digits`,difficulty:`easy`,pattern:`Digit arithmetic`,topic:`loops-functions`,tags:[`math`,`loop`],prompt:"Given a whole number `n` that is 0 or more, return the sum of its digits.\n\nTry it with arithmetic instead of turning the number into a string: `n % 10` gives the last digit, and dividing by 10 (rounding down) removes it.",examples:[{input:`n = 123`,output:`6`,explain:`1 + 2 + 3 = 6`},{input:`n = 4096`,output:`19`,explain:`4 + 0 + 9 + 6 = 19`}],constraints:[`0 <= n <= 10^9`],function:{javascript:`sumDigits`,python:`sum_digits`},params:[`n`],starter:{javascript:`function sumDigits(n) {
  // your code here
}
`,python:`def sum_digits(n):
    # your code here
    pass
`},tests:[{args:[123],expected:6},{args:[4096],expected:19},{args:[0],expected:0,hidden:!0},{args:[7],expected:7,hidden:!0},{args:[1e6],expected:1,hidden:!0},{args:[99999],expected:45,hidden:!0}],hints:["Loop while `n` is greater than 0. Each time, add `n % 10` to a total.","Remove the last digit with `n = Math.floor(n / 10)` in JavaScript or `n //= 10` in Python. Plain `/` gives a decimal."],solution:{javascript:`function sumDigits(n) {
  let total = 0
  while (n > 0) {
    total += n % 10
    n = Math.floor(n / 10)
  }
  return total
}
`,python:`def sum_digits(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total
`},explanation:"Peel digits off the right end: `% 10` reads the last digit and integer division by 10 drops it. The loop runs once per digit. For 0 the loop never runs and the total stays 0, which is the right answer.",complexity:{time:`O(d) where d is the number of digits`,space:`O(1)`}},{id:`iterative-factorial`,title:`Factorial with a loop`,difficulty:`easy`,pattern:`Accumulator`,topic:`loops-functions`,tags:[`math`,`loop`],prompt:"Return `n!` (n factorial), the product `1 * 2 * 3 * ... * n`. By definition `0!` is 1.\n\nUse a loop, not recursion.",examples:[{input:`n = 5`,output:`120`,explain:`1 * 2 * 3 * 4 * 5 = 120`},{input:`n = 0`,output:`1`}],constraints:[`0 <= n <= 18 (so the answer fits exactly in a JavaScript number)`],function:{javascript:`factorial`,python:`factorial`},params:[`n`],starter:{javascript:`function factorial(n) {
  // your code here
}
`,python:`def factorial(n):
    # your code here
    pass
`},tests:[{args:[5],expected:120},{args:[0],expected:1},{args:[1],expected:1,hidden:!0},{args:[10],expected:3628800,hidden:!0},{args:[18],expected:6402373705728e3,hidden:!0}],hints:[`Start a running product at 1, not 0. Anything times 0 is 0.`,"Multiply the product by every number from 2 up to `n`. For `n = 0` or `n = 1` the loop does nothing and 1 is already right."],solution:{javascript:`function factorial(n) {
  let product = 1
  for (let i = 2; i <= n; i++) {
    product *= i
  }
  return product
}
`,python:`def factorial(n):
    product = 1
    for i in range(2, n + 1):
        product *= i
    return product
`},explanation:`An accumulator starts at the identity value for its operation (1 for multiplication, 0 for addition) and folds each number in. The loop version uses constant memory, while a recursive version keeps one stack frame per call.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`nth-fibonacci`,title:`Nth Fibonacci number`,difficulty:`easy`,pattern:`Keep the last two values`,topic:`loops-functions`,tags:[`math`,`loop`,`dynamic programming`],prompt:"The Fibonacci numbers start 0, 1, and each one after that is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8, 13, ...\n\nReturn `fib(n)`, where `fib(0)` is 0 and `fib(1)` is 1. Make it fast enough for `n = 50`: the simple recursive version takes far too long there.",examples:[{input:`n = 6`,output:`8`,explain:`0, 1, 1, 2, 3, 5, 8: index 6 is 8.`},{input:`n = 10`,output:`55`}],constraints:[`0 <= n <= 70`],function:{javascript:`fib`,python:`fib`},params:[`n`],starter:{javascript:`function fib(n) {
  // your code here
}
`,python:`def fib(n):
    # your code here
    pass
`},tests:[{args:[6],expected:8},{args:[10],expected:55},{args:[0],expected:0,hidden:!0},{args:[1],expected:1,hidden:!0},{args:[2],expected:1,hidden:!0},{args:[30],expected:832040,hidden:!0},{args:[50],expected:12586269025,hidden:!0}],hints:[`You only ever need the two most recent numbers to make the next one.`,"Keep two variables, `a = 0` and `b = 1`. Repeat `n` times: the new pair is `(b, a + b)`. Then `a` is your answer."],solution:{javascript:`function fib(n) {
  let a = 0
  let b = 1
  for (let i = 0; i < n; i++) {
    const next = a + b
    a = b
    b = next
  }
  return a
}
`,python:`def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
`},explanation:"Calling `fib(n - 1) + fib(n - 2)` recursively recomputes the same values again and again, so the work roughly doubles with each step of n. Walking forward and keeping only the last two values does each step once. This is the smallest example of dynamic programming.",complexity:{time:`O(n)`,space:`O(1)`}},{id:`anagram-check`,title:`Anagram check`,difficulty:`easy`,pattern:`Counting with a map`,topic:`data-structures`,tags:[`string`,`hash map`],prompt:"Two words are anagrams when one is a rearrangement of the other, using every letter exactly as many times. Return `true` (in Python `True`) if `a` and `b` are anagrams, and `false` otherwise.\n\nBoth strings contain only lowercase letters. Two empty strings count as anagrams.",examples:[{input:`a = "listen", b = "silent"`,output:`true`},{input:`a = "rat", b = "car"`,output:`false`,explain:`"rat" has a t and "car" has a c.`}],constraints:[`0 <= a.length, b.length <= 10^4`,`Only the letters a to z appear`],function:{javascript:`isAnagram`,python:`is_anagram`},params:[`a`,`b`],starter:{javascript:`function isAnagram(a, b) {
  // your code here
}
`,python:`def is_anagram(a, b):
    # your code here
    pass
`},tests:[{args:[`listen`,`silent`],expected:!0},{args:[`rat`,`car`],expected:!1},{args:[``,``],expected:!0,hidden:!0},{args:[`a`,`a`],expected:!0,hidden:!0},{args:[`aab`,`abb`],expected:!1,hidden:!0},{args:[`abc`,`abcd`],expected:!1,hidden:!0},{args:[`dusty`,`study`],expected:!0,hidden:!0}],hints:[`If the lengths differ, they cannot be anagrams.`,"Count how many times each letter appears in `a`, then subtract the counts for `b`. Anagrams leave every count at 0."],solution:{javascript:`function isAnagram(a, b) {
  if (a.length !== b.length) return false
  const counts = new Map()
  for (const ch of a) counts.set(ch, (counts.get(ch) || 0) + 1)
  for (const ch of b) {
    const left = (counts.get(ch) || 0) - 1
    if (left < 0) return false
    counts.set(ch, left)
  }
  return true
}
`,python:`def is_anagram(a, b):
    if len(a) != len(b):
        return False
    counts = {}
    for ch in a:
        counts[ch] = counts.get(ch, 0) + 1
    for ch in b:
        left = counts.get(ch, 0) - 1
        if left < 0:
            return False
        counts[ch] = left
    return True
`},explanation:`Count letters in one string and spend them with the other. With equal lengths, a count that would go below zero is the only way to fail. Sorting both strings and comparing also works, but costs O(n log n) instead of O(n).`,complexity:{time:`O(n)`,space:`O(1), at most 26 letters`}},{id:`dedupe-keep-order`,title:`Remove duplicates, keep order`,difficulty:`easy`,pattern:`Seen set`,topic:`data-structures`,tags:[`array`,`set`],prompt:"Return a new array with the duplicates removed from `nums`. Keep the first time each value appears, in its original order.",examples:[{input:`nums = [1, 2, 2, 3, 1]`,output:`[1, 2, 3]`},{input:`nums = [5, 5, 5]`,output:`[5]`}],constraints:[`0 <= nums.length <= 10^4`,`-10^9 <= nums[i] <= 10^9`],function:{javascript:`removeDuplicates`,python:`remove_duplicates`},params:[`nums`],starter:{javascript:`function removeDuplicates(nums) {
  // your code here
}
`,python:`def remove_duplicates(nums):
    # your code here
    pass
`},tests:[{args:[[1,2,2,3,1]],expected:[1,2,3]},{args:[[5,5,5]],expected:[5]},{args:[[]],expected:[],hidden:!0},{args:[[3,1,2]],expected:[3,1,2],hidden:!0},{args:[[-1,0,-1,0,2]],expected:[-1,0,2],hidden:!0},{args:[[4,3,4,3,4,3]],expected:[4,3],hidden:!0}],hints:[`Walk the array once and build the result as you go.`,`Keep a set of values you have already added. Checking a set is fast; searching the result array each time is slow for big inputs.`],solution:{javascript:`function removeDuplicates(nums) {
  const seen = new Set()
  const result = []
  for (const n of nums) {
    if (!seen.has(n)) {
      seen.add(n)
      result.push(n)
    }
  }
  return result
}
`,python:`def remove_duplicates(nums):
    seen = set()
    result = []
    for n in nums:
        if n not in seen:
            seen.add(n)
            result.append(n)
    return result
`},explanation:'A set answers "have I seen this?" in constant time on average, so one pass is enough. Checking `result.includes(n)` (or `n in result`) instead gives the same answer but scans the result every time, which is O(n^2) overall.',complexity:{time:`O(n)`,space:`O(n)`}},{id:`second-largest-distinct`,title:`Second largest value`,difficulty:`easy`,pattern:`Running best`,topic:`data-structures`,tags:[`array`,`loop`],prompt:"Return the second largest distinct value in `nums`. Repeated values count once, so in `[5, 5, 4]` the answer is 4.\n\nIf there is no second distinct value (the array is empty, has one value, or every value is the same), return `null` (in Python `None`).",examples:[{input:`nums = [3, 1, 4, 1, 5]`,output:`4`},{input:`nums = [5, 5, 5]`,output:`null`,explain:`There is only one distinct value.`}],constraints:[`0 <= nums.length <= 10^4`,`-10^9 <= nums[i] <= 10^9`],function:{javascript:`secondLargest`,python:`second_largest`},params:[`nums`],starter:{javascript:`function secondLargest(nums) {
  // your code here
}
`,python:`def second_largest(nums):
    # your code here
    pass
`},tests:[{args:[[3,1,4,1,5]],expected:4},{args:[[5,5,5]],expected:null},{args:[[7]],expected:null,hidden:!0},{args:[[]],expected:null,hidden:!0},{args:[[-2,-1]],expected:-2,hidden:!0},{args:[[2,2,1]],expected:1,hidden:!0},{args:[[10,10,9,9,8]],expected:9,hidden:!0},{args:[[1,2,3,3]],expected:2,hidden:!0}],hints:[`Track two values as you scan: the largest so far and the second largest so far. Start both as "nothing yet" (null or None).`,`When a number beats the largest, the old largest moves down to second. When it only beats the second (and is not equal to the largest), it becomes the new second.`],solution:{javascript:`function secondLargest(nums) {
  let first = null
  let second = null
  for (const n of nums) {
    if (first === null || n > first) {
      second = first
      first = n
    } else if (n !== first && (second === null || n > second)) {
      second = n
    }
  }
  return second
}
`,python:`def second_largest(nums):
    first = None
    second = None
    for n in nums:
        if first is None or n > first:
            second = first
            first = n
        elif n != first and (second is None or n > second):
            second = n
    return second
`},explanation:"One pass keeps the top two distinct values. The `n !== first` check is what makes duplicates of the largest value not count twice. Sorting and picking from the end also works but takes O(n log n) and still needs care with duplicates.",complexity:{time:`O(n)`,space:`O(1)`}},{id:`capitalize-each-word`,title:`Capitalize each word`,difficulty:`easy`,pattern:`Look at the previous character`,topic:`python-basics`,tags:[`string`,`loop`],prompt:`Return \`s\` with the first character of every word in uppercase. Words are separated by spaces.

Leave every other character exactly as it is, and keep all the spaces, including extra ones at the start, the end or between words.`,examples:[{input:`s = "hello world"`,output:`"Hello World"`},{input:`s = "iPhone and macOS"`,output:`"IPhone And MacOS"`,explain:`Only first letters change; the rest stays as it was.`}],constraints:[`0 <= s.length <= 10^4`,`Words are separated by space characters only`],function:{javascript:`capitalizeWords`,python:`capitalize_words`},params:[`s`],starter:{javascript:`function capitalizeWords(s) {
  // your code here
}
`,python:`def capitalize_words(s):
    # your code here
    pass
`},tests:[{args:[`hello world`],expected:`Hello World`},{args:[`the quick brown fox`],expected:`The Quick Brown Fox`},{args:[``],expected:``,hidden:!0},{args:[`  two  spaces  `],expected:`  Two  Spaces  `,hidden:!0},{args:[`iPhone and macOS`],expected:`IPhone And MacOS`,hidden:!0},{args:[`x`],expected:`X`,hidden:!0},{args:[`don't stop`],expected:`Don't Stop`,hidden:!0},{args:[`123 go`],expected:`123 Go`,hidden:!0}],hints:[`A character starts a word when it is the first character, or when the character before it is a space.`,"Build a new string: uppercase the characters that start a word and copy the rest unchanged. Python's `title()` is tempting, but it also lowercases the rest of each word and capitalizes after apostrophes."],solution:{javascript:`function capitalizeWords(s) {
  let result = ''
  for (let i = 0; i < s.length; i++) {
    const startsWord = i === 0 || s[i - 1] === ' '
    result += startsWord ? s[i].toUpperCase() : s[i]
  }
  return result
}
`,python:`def capitalize_words(s):
    result = []
    for i, ch in enumerate(s):
        starts_word = i == 0 or s[i - 1] == ' '
        result.append(ch.upper() if starts_word else ch)
    return ''.join(result)
`},explanation:`Decide per character by looking one step back: after a space (or at the very start) is a word start. Uppercasing a digit or a space does nothing, so no special cases are needed. Splitting on spaces and joining back would lose runs of extra spaces unless you are careful, which is why the character scan is simpler here.`,complexity:{time:`O(n)`,space:`O(n)`}},{id:`missing-number-0-to-n`,title:`Find the missing number`,difficulty:`easy`,pattern:`Math shortcut`,topic:`data-structures`,tags:[`array`,`math`],prompt:"The array `nums` holds `n` different numbers taken from the range 0 to `n`, so exactly one number in that range is missing. Return the missing number.",examples:[{input:`nums = [3, 0, 1]`,output:`2`,explain:`n is 3, so the range is 0 to 3, and 2 is missing.`},{input:`nums = [0, 1]`,output:`2`,explain:`The missing number can be n itself.`}],constraints:[`1 <= nums.length <= 10^4`,`All numbers are different and between 0 and n`],function:{javascript:`missingNumber`,python:`missing_number`},params:[`nums`],starter:{javascript:`function missingNumber(nums) {
  // your code here
}
`,python:`def missing_number(nums):
    # your code here
    pass
`},tests:[{args:[[3,0,1]],expected:2},{args:[[0,1]],expected:2},{args:[[1]],expected:0,hidden:!0},{args:[[0]],expected:1,hidden:!0},{args:[[9,6,4,2,3,5,7,0,1]],expected:8,hidden:!0},{args:[[1,2,3,4]],expected:0,hidden:!0}],hints:[`What would the numbers from 0 to n add up to if none were missing?`,"The sum of 0 to n is `n * (n + 1) / 2`. Subtract the actual sum of `nums` and you are left with the missing number."],solution:{javascript:`function missingNumber(nums) {
  const n = nums.length
  let expected = (n * (n + 1)) / 2
  for (const x of nums) expected -= x
  return expected
}
`,python:`def missing_number(nums):
    n = len(nums)
    expected = n * (n + 1) // 2
    for x in nums:
        expected -= x
    return expected
`},explanation:`The full range 0 to n has a known total, n(n + 1) / 2, so whatever the array is short of is the missing value. A set of the values also works (check 0 to n one by one) but uses O(n) extra memory. Another classic trick XORs every index and value together.`,complexity:{time:`O(n)`,space:`O(1)`}},{id:`merge-two-sorted-arrays`,title:`Merge two sorted arrays`,difficulty:`easy`,pattern:`Two pointers`,topic:`data-structures`,tags:[`array`,`two pointers`,`sorting`],prompt:"The arrays `a` and `b` are each sorted from smallest to largest. Return one new sorted array that contains every number from both.\n\nDo it in a single pass with two indexes, without sorting the combined array. This is the merge step of merge sort.",examples:[{input:`a = [1, 3, 5], b = [2, 4, 6]`,output:`[1, 2, 3, 4, 5, 6]`},{input:`a = [1, 2, 7], b = [3]`,output:`[1, 2, 3, 7]`}],constraints:[`0 <= a.length, b.length <= 10^4`,`Both arrays are sorted in non-decreasing order`,`Duplicates are kept`],function:{javascript:`mergeSorted`,python:`merge_sorted`},params:[`a`,`b`],starter:{javascript:`function mergeSorted(a, b) {
  // your code here
}
`,python:`def merge_sorted(a, b):
    # your code here
    pass
`},tests:[{args:[[1,3,5],[2,4,6]],expected:[1,2,3,4,5,6]},{args:[[1,2,7],[3]],expected:[1,2,3,7]},{args:[[],[]],expected:[],hidden:!0},{args:[[],[1,2]],expected:[1,2],hidden:!0},{args:[[5],[]],expected:[5],hidden:!0},{args:[[1,1,2],[1,3]],expected:[1,1,1,2,3],hidden:!0},{args:[[-3,0,4],[-5,-1,10]],expected:[-5,-3,-1,0,4,10],hidden:!0}],hints:[`Keep an index into each array. At every step, the smallest remaining number is at one of the two indexes.`,"Take the smaller of `a[i]` and `b[j]` and move that index forward. When one array runs out, copy the rest of the other one."],solution:{javascript:`function mergeSorted(a, b) {
  const result = []
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++])
    else result.push(b[j++])
  }
  while (i < a.length) result.push(a[i++])
  while (j < b.length) result.push(b[j++])
  return result
}
`,python:`def merge_sorted(a, b):
    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result
`},explanation:"Both inputs are already sorted, so the next output value is always at the front of one of them. Comparing the two fronts and advancing one index produces the merged array in a single pass. Using `<=` takes from `a` first on ties, which keeps the merge stable.",complexity:{time:`O(n + m)`,space:`O(n + m) for the output`}}],Be={set:Ie,title:Le,description:Re,order:0,challenges:ze};export{ne as _,De as a,xe as c,me as d,fe as f,ie as g,oe as h,ke as i,ve as l,ce as m,Ne as n,Te as o,ue as p,je as r,Ce as s,Fe as t,ge as u,ee as v};