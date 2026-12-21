const course = [
  {
    "title": "A first crate",
    "items": [
      {
        "q": "Which directory holds executable source files?",
        "answer": "src"
      },
      {
        "q": "Extension for source with contracts, including the dot?",
        "answer": ".rt"
      },
      {
        "q": "Root filename for a binary in src/?",
        "answer": "main.rt"
      },
      {
        "q": "Which file names the Bazel target?",
        "answer": "BUILD.bazel"
      },
      {
        "q": "Which keyword introduces a function?",
        "answer": "fn"
      },
      {
        "q": "How many values does u8 represent?",
        "answer": "256"
      },
      {
        "q": "Return the sensor reading unchanged.",
        "lo": 0,
        "hi": 255,
        "solution": "x"
      },
      {
        "q": "Ignore the input and emit the largest byte.",
        "lo": 0,
        "hi": 255,
        "solution": "255"
      },
      {
        "q": "Advance a counter by one.",
        "lo": 0,
        "hi": 254,
        "solution": "x + 1"
      },
      {
        "q": "Display the number of complete pairs.",
        "lo": 0,
        "hi": 255,
        "solution": "x / 2"
      }
    ]
  },
  {
    "title": "Contracts",
    "items": [
      {
        "q": "Keyword for a caller obligation?",
        "answer": "requires"
      },
      {
        "q": "Keyword for a guarantee on return?",
        "answer": "ensures"
      },
      {
        "q": "Name of the returned value in a contract?",
        "answer": "result"
      },
      {
        "q": "Which language expresses the clauses?",
        "answer": "AnTT"
      },
      {
        "q": "Which directory holds mathematical definitions?",
        "answer": "specs"
      },
      {
        "q": "Equality symbol in an AnTT clause?",
        "answer": "≡"
      },
      {
        "q": "Meet result ≡ x + 7.",
        "lo": 0,
        "hi": 248,
        "solution": "x + 7"
      },
      {
        "q": "Meet result + 9 ≡ x.",
        "lo": 9,
        "hi": 255,
        "solution": "x - 9"
      },
      {
        "q": "Meet result + x ≡ 255.",
        "lo": 0,
        "hi": 255,
        "solution": "255 - x"
      },
      {
        "q": "Meet result ≡ 3 * x + 1.",
        "lo": 0,
        "hi": 84,
        "solution": "3 * x + 1"
      }
    ]
  },
  {
    "title": "Bounds",
    "items": [
      {
        "q": "Largest safe x for x + 19 on u8?",
        "answer": "236"
      },
      {
        "q": "Smallest safe x for x - 17?",
        "answer": "17"
      },
      {
        "q": "First byte that overflows when doubled?",
        "answer": "128"
      },
      {
        "q": "Largest valid shift count for a byte?",
        "answer": "7"
      },
      {
        "q": "Forbidden unsigned divisor?",
        "answer": "0"
      },
      {
        "q": "Method for deliberate wrapping addition?",
        "answer": "wrapping_add"
      },
      {
        "q": "Compute the square of a small byte.",
        "lo": 0,
        "hi": 15,
        "solution": "x * x"
      },
      {
        "q": "Return x increased by half of x rounded down.",
        "lo": 0,
        "hi": 170,
        "solution": "x + x / 2"
      },
      {
        "q": "Round x up to a number of four-seat cars without overflowing.",
        "lo": 0,
        "hi": 255,
        "solution": "if x == 0 { 0 } else { (x - 1) / 4 + 1 }"
      },
      {
        "q": "Return the tens digit in decimal.",
        "lo": 0,
        "hi": 255,
        "solution": "x / 10 % 10"
      }
    ]
  },
  {
    "title": "Branch proofs",
    "items": [
      {
        "q": "Which directory holds AnTT proof files?",
        "answer": "proofs"
      },
      {
        "q": "Symbol for an unfinished proof?",
        "answer": "?"
      },
      {
        "q": "Which AnTT construct splits a sum into cases?",
        "answer": "elim"
      },
      {
        "q": "Name of the arithmetic tactic in the official max example?",
        "answer": "grind_qf"
      },
      {
        "q": "Macro for a local intermediate claim, including !?",
        "answer": "prove!"
      },
      {
        "q": "Smallest x in the else arm of if x < 42?",
        "answer": "42"
      },
      {
        "q": "Cap a reading at 80.",
        "lo": 0,
        "hi": 255,
        "solution": "if x < 80 { x } else { 80 }"
      },
      {
        "q": "Return the larger of x and 30.",
        "lo": 0,
        "hi": 255,
        "solution": "if x < 30 { 30 } else { x }"
      },
      {
        "q": "Return the absolute distance to 100.",
        "lo": 0,
        "hi": 255,
        "solution": "if x < 100 { 100 - x } else { x - 100 }"
      },
      {
        "q": "Return 1 for an odd byte and 0 otherwise.",
        "lo": 0,
        "hi": 255,
        "solution": "x % 2"
      }
    ]
  },
  {
    "title": "Ownership",
    "items": [
      {
        "q": "How many times must a linear value be consumed?",
        "answer": "1"
      },
      {
        "q": "Which trait allows an unused value to go out of scope?",
        "answer": "Drop"
      },
      {
        "q": "Which trait allows implicit duplication?",
        "answer": "Copy"
      },
      {
        "q": "Prefix of a shared reference?",
        "answer": "&"
      },
      {
        "q": "Prefix of an exclusive reference?",
        "answer": "&mut"
      },
      {
        "q": "How many simultaneous exclusive borrows of one whole value?",
        "answer": "1"
      },
      {
        "q": "Model a ticket consumed completely. Return remaining credit.",
        "lo": 0,
        "hi": 255,
        "solution": "0"
      },
      {
        "q": "Use two copies of x to compute twice its value.",
        "lo": 0,
        "hi": 127,
        "solution": "x + x"
      },
      {
        "q": "Return the larger share of a near-even two-way split.",
        "lo": 0,
        "hi": 255,
        "solution": "x - x / 2"
      },
      {
        "q": "Return the leftover after making groups of five.",
        "lo": 0,
        "hi": 255,
        "solution": "x % 5"
      }
    ]
  },
  {
    "title": "State changes",
    "items": [
      {
        "q": "Projection for a shared reference named a?",
        "answer": "a.now"
      },
      {
        "q": "Value before a mutable call on b?",
        "answer": "b.old"
      },
      {
        "q": "Value when the mutable borrow of b ends?",
        "answer": "b.new"
      },
      {
        "q": "AnTT list concatenation operator?",
        "answer": "++"
      },
      {
        "q": "Length after pushing once onto a list of length 19?",
        "answer": "20"
      },
      {
        "q": "Last valid index in a nonempty 12-element array?",
        "answer": "11"
      },
      {
        "q": "Model a push by returning the new length.",
        "lo": 0,
        "hi": 254,
        "solution": "x + 1"
      },
      {
        "q": "Model pop with no change on empty.",
        "lo": 0,
        "hi": 255,
        "solution": "if x == 0 { 0 } else { x - 1 }"
      },
      {
        "q": "Return space left in a 64-slot buffer.",
        "lo": 0,
        "hi": 64,
        "solution": "64 - x"
      },
      {
        "q": "Remove up to eight elements and return the new length.",
        "lo": 0,
        "hi": 255,
        "solution": "if x < 8 { 0 } else { x - 8 }"
      }
    ]
  },
  {
    "title": "Models and invariants",
    "items": [
      {
        "q": "Keyword for a proof-only field?",
        "answer": "ghost"
      },
      {
        "q": "Trait for the mathematical view of a type?",
        "answer": "Model"
      },
      {
        "q": "Symbol for natural numbers in AnTT?",
        "answer": "ℕ"
      },
      {
        "q": "Remainder of any even byte modulo two?",
        "answer": "0"
      },
      {
        "q": "Largest even byte?",
        "answer": "254"
      },
      {
        "q": "Smallest positive multiple of six?",
        "answer": "6"
      },
      {
        "q": "Round down to an even value.",
        "lo": 0,
        "hi": 255,
        "solution": "x - x % 2"
      },
      {
        "q": "Round up to an even byte.",
        "lo": 0,
        "hi": 254,
        "solution": "x + x % 2"
      },
      {
        "q": "Project x onto the nearest value in [10, 90].",
        "lo": 0,
        "hi": 255,
        "solution": "if x < 10 { 10 } else { if x > 90 { 90 } else { x } }"
      },
      {
        "q": "Return the largest multiple of six at most x.",
        "lo": 0,
        "hi": 255,
        "solution": "x / 6 * 6"
      }
    ]
  },
  {
    "title": "Loops and progress",
    "items": [
      {
        "q": "Technical term for a fact preserved at a loop head?",
        "answer": "invariant"
      },
      {
        "q": "Technical term for a decreasing termination quantity?",
        "answer": "measure"
      },
      {
        "q": "Filename for loop invariants inside proofs/?",
        "answer": "Invariants.antt"
      },
      {
        "q": "Attribute excluding panic without requiring termination, omit #[ ]?",
        "answer": "never_panics"
      },
      {
        "q": "Attribute for termination under fairness and no panic, omit #[ ]?",
        "answer": "total"
      },
      {
        "q": "Iterations to count from 0 to 20 in steps of 2?",
        "answer": "10"
      },
      {
        "q": "At index x of 120, compute work remaining before the next step.",
        "lo": 0,
        "hi": 120,
        "solution": "120 - x"
      },
      {
        "q": "Return the next index in a reverse walk.",
        "lo": 1,
        "hi": 255,
        "solution": "x - 1"
      },
      {
        "q": "Advance by three, stopping exactly at 99.",
        "lo": 0,
        "hi": 99,
        "solution": "if x > 96 { 99 } else { x + 3 }"
      },
      {
        "q": "How many complete halvings until x becomes zero for x up to 7? Count each division.",
        "lo": 0,
        "hi": 7,
        "solution": "if x == 0 { 0 } else { if x < 2 { 1 } else { if x < 4 { 2 } else { 3 } } }"
      }
    ]
  },
  {
    "title": "Verification scope",
    "items": [
      {
        "q": "CLI flag for a build without proofs?",
        "answer": "--unproved"
      },
      {
        "q": "Bazel boolean setting to disable proofs, value only?",
        "answer": "False"
      },
      {
        "q": "Attribute allowing arbitrary IO, omit #[ ]?",
        "answer": "unconfined"
      },
      {
        "q": "Attribute to opt out of crate-wide totality, omit #[ ]?",
        "answer": "partial"
      },
      {
        "q": "Dialect selected by .rs files?",
        "answer": "Rust"
      },
      {
        "q": "Bazel command verb for a full build?",
        "answer": "build"
      },
      {
        "q": "Return 1 only when x + 8 would overflow.",
        "lo": 0,
        "hi": 255,
        "solution": "if x > 247 { 1 } else { 0 }"
      },
      {
        "q": "Return 200 / x with fallback 255 at zero.",
        "lo": 0,
        "hi": 255,
        "solution": "if x == 0 { 255 } else { 200 / x }"
      },
      {
        "q": "Compute wrapping successor without overflowing any intermediate.",
        "lo": 0,
        "hi": 255,
        "solution": "if x == 255 { 0 } else { x + 1 }"
      },
      {
        "q": "Return 1 if x is a valid index in a list of length 17, else 0.",
        "lo": 0,
        "hi": 255,
        "solution": "if x < 17 { 1 } else { 0 }"
      }
    ]
  },
  {
    "title": "A bounded meter",
    "items": [
      {
        "q": "Meter capacity 60. Largest starting value safe for an exact refill of 12?",
        "answer": "48"
      },
      {
        "q": "How much of a 12-unit refill fits at 53 of 60?",
        "answer": "7"
      },
      {
        "q": "First valid start that loses part of a 12-unit refill at capacity 60?",
        "answer": "49"
      },
      {
        "q": "AnTT conjunction symbol for two guarantees?",
        "answer": "×"
      },
      {
        "q": "AnTT disjunction symbol for two cases?",
        "answer": "⊎"
      },
      {
        "q": "Number of valid states including empty and full at capacity 60?",
        "answer": "61"
      },
      {
        "q": "Refill by 12 without exceeding capacity 60.",
        "lo": 0,
        "hi": 60,
        "solution": "if x > 48 { 60 } else { x + 12 }"
      },
      {
        "q": "Compute discarded units after that refill.",
        "lo": 0,
        "hi": 60,
        "solution": "if x > 48 { x - 48 } else { 0 }"
      },
      {
        "q": "Report charge as a truncated integer percentage of 60. Avoid overflow.",
        "lo": 0,
        "hi": 60,
        "solution": "x / 3 * 5 + x % 3 * 5 / 3"
      },
      {
        "q": "Refill by 12 up to 60 then spend 5. Return the final state.",
        "lo": 0,
        "hi": 60,
        "solution": "if x > 48 { 55 } else { x + 7 }"
      }
    ]
  }
];
if(typeof module!=="undefined") module.exports=course;
