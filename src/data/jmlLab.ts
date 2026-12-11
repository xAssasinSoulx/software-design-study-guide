export type Clause = { id: string; text: string; good: boolean; why: string };

export type ContractProblem = {
  id: string;
  title: string;
  source: string;
  code: string;
  ask: string;
  clauses: Clause[];
  model: string;
  explanation: string;
};

export const CONTRACTS: ContractProblem[] = [
  {
    id: "heap",
    title: "HeapSort.heapify and sort",
    source: "W22 sample Q5",
    ask: "Historical-key comparison only: select clauses transcribed from the sample key. Matching the key does not make a clause sound. Read the corrections below before using these in a contract.",
    code: `public static void heapify(int[] arr, final int i, final int len) {
  int j = i;
  while (true) {
    int m = j;
    if (m <= len / 2) {
      int c = 2 * m;
      if (arr[c - 1] < arr[m - 1]) m = c;
      if (c < len && arr[c] < arr[m - 1]) m = c + 1;
    }
    if (m == j) break;
    // swap arr[j-1] with arr[m-1]; j = m
  }
}
public static void sort(int[] arr) { /* build heap, then extract */ }`,
    clauses: [
      { id: "a", text: "requires arr != null && arr.length >= 0;", good: true, why: "Key wording only: length >= 0 allows an empty array. Non-empty requires length > 0." },
      { id: "b", text: "requires arr == null;", good: false, why: "That is the opposite of the precondition." },
      { id: "c", text: "requires i < arr.length && i >= 0;", good: true, why: "Key wording only: this body uses arr[i-1], so i=0 is unsafe; the intended one-based range is 1 <= i && i <= len." },
      { id: "d", text: "requires len < arr.length && len >= 0;", good: true, why: "Key wording only: len may equal arr.length for the full heap; a non-empty heap uses 1 <= len && len <= arr.length." },
      { id: "e", text: "loop_invariant \\forall int k; j < k <= len/2; arr[(k-1)/2] >= arr[2*k+1];", good: true, why: "Key wording only: it mixes index conventions and may read beyond the array. Do not use it as a verified invariant." },
      { id: "f", text: "loop_invariant \\forall int k; j < k <= len/2; arr[(k-1)/2] >= arr[2*k+2];", good: true, why: "Key wording only: a right-child expression also needs a bounds guard. This is not a verified invariant." },
      { id: "g", text: "ensures \\forall int k, j; 0 <= k < j < arr.length; arr[k] >= arr[j];", good: true, why: "Non-increasing order after sort." },
      { id: "h", text: "ensures arr.length == 0;", good: false, why: "Sort must not throw the elements away." },
    ],
    model: `/*@ requires arr != null && arr.length >= 0;
  @ requires i < arr.length && i >= 0;
  @ requires len < arr.length && len >= 0;
  @*/
void heapify(int[] arr, int i, int len) {
  //@ loop_invariant \\forall int k; j < k <= len/2; arr[(k-1)/2] >= arr[2*k+1];
  //@ loop_invariant \\forall int k; j < k <= len/2; arr[(k-1)/2] >= arr[2*k+2];
}

/*@ ensures \\forall int k, j; 0 <= k < j < arr.length; arr[k] >= arr[j];
  @ ensures \\forall int k; 0 <= k < arr.length; \\old(arr).contains(arr[k]);
  @*/
void sort(int[] arr)`,
    explanation:
      "Historical transcription, not executable verified JML. requires is a method precondition; loop_invariant must hold at loop entry and be preserved. The displayed body uses one-based heap positions with arr[j-1], but the key mixes index conventions and may access out of bounds. Its >= comparisons also conflict with this min-heap body. Java arrays have no contains method; \\old(arr) preserves the reference, not a snapshot of its elements. A sorting contract needs order AND preservation of each value’s multiplicity, comparing pre-state element values. See the correction panel on the cheat sheet.",
  },
  {
    id: "debit",
    title: "debit",
    source: "JML slides",
    ask: "Select the clauses that match the debit example: a non-negative amount, the balance drops by that amount, and the return value is the new balance.",
    code: `public int debit(int amount) { /* balance = balance - amount; return balance; */ }`,
    clauses: [
      { id: "a", text: "requires amount >= 0;", good: true, why: "The caller must not pass a negative amount." },
      { id: "b", text: "requires amount < 0;", good: false, why: "That would demand an illegal call." },
      { id: "c", text: "ensures balance == \\old(balance) - amount;", good: true, why: "The strong postcondition on the slides." },
      { id: "d", text: "ensures \\result == balance;", good: true, why: "debit returns the updated balance." },
      { id: "e", text: "ensures balance == \\old(balance) + amount;", good: false, why: "That is deposit, not debit." },
      { id: "f", text: "assignable balance;", good: true, why: "The frame slide says debit may assign only balance." },
    ],
    model: `/*@ requires amount >= 0;
    assignable balance;
    ensures balance == \\old(balance) - amount && \\result == balance;
  @*/
public int debit(int amount)`,
    explanation:
      "If the precondition fails, this specification gives the caller no guarantee; that does not remove Java’s runtime semantics. A weaker legal postcondition on the same slide is balance <= \\old(balance), and a vacuous one is ensures true. Stronger tells the caller more.",
  },
  {
    id: "max",
    title: "max of an array",
    source: "Practice in the style of the quantifier slides",
    ask: "Select a precondition and the two postconditions that say the result is an element and nothing is larger.",
    code: `public static int max(int[] a) {
  int m = a[0];
  for (int i = 1; i < a.length; i++) if (a[i] > m) m = a[i];
  return m;
}`,
    clauses: [
      { id: "a", text: "requires a != null && a.length > 0;", good: true, why: "a[0] is unsafe on null or empty." },
      { id: "b", text: "requires a.length == 0;", good: false, why: "The method cannot read a[0] in that case." },
      { id: "c", text: "ensures \\exists int i; 0 <= i && i < a.length; a[i] == \\result;", good: true, why: "The result is one of the elements." },
      { id: "d", text: "ensures \\forall int i; 0 <= i && i < a.length; a[i] <= \\result;", good: true, why: "Nothing is greater." },
      { id: "e", text: "ensures \\result == 0;", good: false, why: "The maximum is not a constant." },
      { id: "f", text: "assignable a[*];", good: false, why: "max must not modify the array. assignable \\nothing is the frame." },
    ],
    model: `/*@ requires a != null && a.length > 0;
    assignable \\nothing;
    ensures (\\exists int i; 0 <= i && i < a.length; a[i] == \\result);
    ensures (\\forall int i; 0 <= i && i < a.length; a[i] <= \\result);
  @*/
public static int max(int[] a)`,
    explanation:
      "The loop’s invariant is that m is the max of the prefix already scanned, and the index stays inside the array. decreases a.length - i is a variant. Those are lecture ideas applied to a method the exam style would accept.",
  },
  {
    id: "account",
    title: "Bank account withdraw",
    source: "DbC slides, version 5, and the Account example",
    ask: "Select the clauses for a withdraw that rejects a non-positive amount and an amount above the balance, and that actually decreases the balance.",
    code: `public void withdraw(int amt) { bal -= amt; }
//@ invariant bal >= 0;`,
    clauses: [
      { id: "a", text: "requires amt > 0 && amt <= bal;", good: true, why: "The Account example’s precondition." },
      { id: "b", text: "requires amt < 0;", good: false, why: "A negative withdrawal is not a legal call." },
      { id: "c", text: "ensures bal == \\old(bal) - amt;", good: true, why: "This is what catches a withdraw that adds instead of subtracting." },
      { id: "d", text: "ensures bal == \\old(bal) + amt;", good: false, why: "That postcondition would bless the buggy implementation." },
      { id: "e", text: "assignable bal;", good: true, why: "Only the balance changes." },
      { id: "f", text: "ensures bal < 0;", good: false, why: "That contradicts the invariant bal >= 0." },
    ],
    model: `/*@ requires amt > 0 && amt <= bal;
    assignable bal;
    ensures bal == \\old(bal) - amt;
  @*/
public void withdraw(int amt)`,
    explanation:
      "The DbC slides show a withdraw that adds the amount. The invariant balance > 0 can still hold. Only the postcondition exposes the bug. The invariant is implicit in the precondition and the postcondition, and it must hold even if the method throws.",
  },
  {
    id: "search",
    title: "binary_search result",
    source: "CFG exercise method, contract in the exam’s quantifier style",
    ask: "Select the clauses for a read-only binary search on a non-null, sorted array, returning a valid matching index or −1 when absent.",
    code: `int binary_search(int a[], int target) { /* low, high, middle, return middle or -1 */ }`,
    clauses: [
      { id: "a", text: "requires a != null;", good: true, why: "The array is read." },
      { id: "b", text: "ensures \\result == -1 ==> (\\forall int i; 0 <= i && i < a.length; a[i] != target);", good: true, why: "−1 means the target is nowhere. ==> is on the formula sheet." },
      { id: "c", text: "ensures \\result >= 0 ==> a[\\result] == target;", good: true, why: "Together with the result bounds, a non-negative result identifies the target safely." },
      { id: "f", text: "ensures -1 <= \\result && \\result < a.length;", good: true, why: "Excludes -2 and out-of-range indices, which the implications alone fail to exclude." },
      { id: "g", text: "requires (\\forall int i; 0 <= i && i < a.length - 1; a[i] <= a[i+1]);", good: true, why: "Binary search requires sorted input." },
      { id: "h", text: "assignable \\nothing;", good: true, why: "Search does not modify the array or other pre-existing state." },
      { id: "d", text: "ensures \\result == a.length + 5;", good: false, why: "That index does not exist." },
      { id: "e", text: "assignable a[*];", good: false, why: "Search does not write the array." },
    ],
    model: `/*@ requires a != null;
    requires (\\forall int i; 0 <= i && i < a.length - 1; a[i] <= a[i+1]);
    assignable \\nothing;
    ensures -1 <= \\result && \\result < a.length;
    ensures \\result >= 0 ==> a[\\result] == target;
    ensures \\result == -1 ==> (\\forall int i; 0 <= i < a.length; a[i] != target);
  @*/`,
    explanation:
      "Sortedness belongs in the precondition if the algorithm relies on it: \\forall int i; 0 <= i && i < a.length - 1; a[i] <= a[i+1]. The CFG lab traces the same method. This contract does not claim which equal index is returned when the target occurs twice.",
  },
];
