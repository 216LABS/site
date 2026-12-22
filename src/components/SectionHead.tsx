/** Section title and intro. Sits in the left column of a .section-grid on wide screens. */
export default function SectionHead({ id, title, children }: { id: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="section-head">
      <h2 id={id} className="display h2">
        {title}
      </h2>
      {children}
    </div>
  );
}
