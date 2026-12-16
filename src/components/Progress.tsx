export function Progress({ index, total, done = false }: { index: number; total: number; done?: boolean }) {
  return (
    <ol className="progress" aria-label={`Question ${index + 1} of ${total}`}>
      {Array.from({ length: total }, (_, i) => {
        const state = i < index || (done && i === index) ? "done" : i === index ? "current" : "todo";
        return <li key={i} data-state={state} aria-hidden="true" />;
      })}
    </ol>
  );
}
