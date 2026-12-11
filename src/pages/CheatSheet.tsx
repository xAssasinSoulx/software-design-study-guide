export function CheatSheet() {
  return (
    <article className="grid gap-4">
      <header>
        <p className="kicker">Mirrors the sheet stapled to the W22 paper</p>
        <h1 className="font-serif text-4xl">JML cheat sheet</h1>
        <p className="text-ink/75">Learn the boxed half until you can rewrite it. The lower half is lecture material that was not on that one-page sheet.</p>
      </header>
      <section className="panel p-5 grid gap-2">
        <h2 className="font-serif text-2xl">Common traps to understand</h2>
        <p><code>\old(arr)</code> is the old array reference, not a copy of its contents. <code>\old(arr[i])</code> evaluates that element in the pre-state. Java arrays do not have a <code>contains</code> method.</p>
        <p>Sorting needs both order and a permutation condition. Membership alone loses duplicates: [1, 1, 2] and [1, 2, 2] have the same distinct members but different multiplicities.</p>
        <p>A failed precondition means the contract makes no guarantee for that call. A loop invariant must hold initially and survive each iteration; renaming an incorrect formula does not fix it.</p>
        <p>The heap sample key is kept as a historical transcription in the lab. Its non-empty bounds, child indices, and heap direction need correction before use as a specification.</p>
        <p className="text-sm">References: <a className="underline" href="https://www.openjml.org/tutorial/OldAndOrdering">OpenJML pre-state expressions</a>, <a className="underline" href="https://www.openjml.org/tutorial/Loops">loop specifications</a>, <a className="underline" href="https://www.openjml.org/tutorial/FrameConditions">frame conditions</a>.</p>
      </section>
      <section className="panel p-5">
        <h2 className="font-serif text-2xl">On the exam formula sheet</h2>
        <ul className="mt-3 space-y-2">
          <li>
            <code>requires</code> formula — precondition.
          </li>
          <li>
            <code>ensures</code> formula — postcondition.
          </li>
          <li>
            <code>loop_invariant</code> formula — the sheet prints “loop invariant”. A variant is the decreasing expression.
          </li>
          <li>
            <code>invariant</code> formula — class invariant.
          </li>
          <li>
            <code>\old(E)</code> — value of E in the pre-state.
          </li>
          <li>
            <code>\result</code> — result of the method call.
          </li>
          <li>
            <code>==&gt;</code> <code>&lt;==</code> <code>&lt;==&gt;</code> <code>&lt;=!=&gt;</code>
          </li>
          <li>
            <code>\forall</code> <code>\exists</code>
          </li>
        </ul>
        <pre className="mt-4 overflow-auto rounded-xl bg-ink text-paper p-3 text-sm">{`/*@ requires arr != null;
    ensures \\forall int k, j; 0 <= k < j < arr.length; arr[k] >= arr[j];
  @*/`}</pre>
      </section>
      <section className="panel p-5">
        <h2 className="font-serif text-2xl">Also in the JML lectures</h2>
        <ul className="mt-3 space-y-2 text-sm">
          <li>
            <code>assignable</code> — the only locations the method may modify. The slides do not use <code>modifies</code>.
          </li>
          <li>
            <code>signals (E) formula</code> — if E is thrown, the formula holds. <code>signals_only</code> limits the exceptions.
          </li>
          <li>
            <code>decreases</code> — a non-negative int or long that drops each iteration.
          </li>
          <li>
            <code>pure</code> — no side effects. <code>non_null</code> — the reference is not null. <code>spec_public</code> — a private field may appear in a public spec.
          </li>
          <li>
            <code>==&gt;</code> is <code>!a || b</code> and does not evaluate b when a is false.
          </li>
          <li>
            Quantifier shape: <code>\forall T x; range; body</code>. Generalized: <code>\sum</code>, <code>\product</code>, <code>\num_of</code>, <code>\max</code>, <code>\min</code>.
          </li>
          <li>An invariant holds at every visible call and return, including exceptional exit, and is implicitly part of every pre and post.</li>
          <li>
            <code>ensures true</code> is legal and almost useless. Stronger postconditions tell the caller more.
          </li>
        </ul>
      </section>
    </article>
  );
}
