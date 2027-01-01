import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  /** Dashed badge beside the title */
  note?: string;
  id?: string;
};

/** Eyebrow + big condensed title (+ optional badge and lede). `data-lean` opts the title into the scroll lean-in. */
export function SectionHead({ eyebrow, title, sub, note, id }: Props) {
  const heading = (
    <h2 className="sec-title" id={id} data-lean>
      {title}
    </h2>
  );
  return (
    <div className="sec-head">
      <p className="eyebrow">{eyebrow}</p>
      {note ? (
        <div className="sec-head-row">
          {heading}
          <span className="demo-note">{note}</span>
        </div>
      ) : (
        heading
      )}
      {sub && <p className="sec-sub">{sub}</p>}
    </div>
  );
}
