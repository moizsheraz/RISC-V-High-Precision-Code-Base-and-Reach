// hanoi.js - run: node hanoi.js [disks]

const N = parseInt(process.argv[2], 10) || 5;
const DELAY_MS = 350;

const towers = {
  A: Array.from({ length: N }, (_, i) => N - i),
  B: [],
  C: [],
};

const history = [];

// recursive solver records moves, doesn't apply them
function solve(n, src, dst, spare) {
  if (n === 0) return;
  solve(n - 1, src, spare, dst);
  history.push([src, dst]);
  solve(n - 1, spare, dst, src);
}

const doMove = ([src, dst]) => towers[dst].push(towers[src].pop());

function paint(step) {
  console.clear();
  const header = step === 0
    ? `Hanoi (${N} disks)`
    : `Hanoi (${N} disks)  ${step}/${history.length}   ${history[step - 1][0]} -> ${history[step - 1][1]}`;
  console.log(header + '\n');

  // iterate top row down to bottom
  for (let row = N - 1; row >= 0; row--) {
    let line = '';
    for (const t of ['A', 'B', 'C']) {
      const d = towers[t][row];
      if (d === undefined) {
        line += ' '.repeat(N) + '|' + ' '.repeat(N) + '   ';
      } else {
        const bar = '#'.repeat(d);
        const pad = ' '.repeat(N - d);
        line += pad + bar + '|' + bar + pad + '   ';
      }
    }
    console.log(line);
  }

  const sp = ' '.repeat(N);
  console.log(`${sp}A${sp}   ${sp}B${sp}   ${sp}C${sp}`);
}

solve(N, 'A', 'C', 'B');
paint(0);

let i = 0;
const t = setInterval(() => {
  if (i >= history.length) {
    clearInterval(t);
    console.log(`\n${history.length} moves, done.`);
    return;
  }
  doMove(history[i++]);
  paint(i);
}, DELAY_MS);
