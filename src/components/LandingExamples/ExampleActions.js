import ClipboardActions from "../EpsilPlayground/ClipboardActions";
import { playgroundLink } from "../EpsilPlayground/links";
import styles from "./styles.module.css";

export default function ExampleActions({ code, children }) {
  return (
    <div className={styles.actions}>
      {children}
      <ClipboardActions key={code} code={code} share={false} />
      <a href={playgroundLink(code)} target="_blank" rel="noopener noreferrer">
        Open in playground <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
