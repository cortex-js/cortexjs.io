import { useState } from "react";
import {
  areaMeasurement, initialLengthUncertainty, maxLengthUncertainty, uncertaintyStep,
} from "./examples.mjs";
import ExampleActions from "./ExampleActions";
import styles from "./styles.module.css";

export default function Uncertainty() {
  const [lengthError, setLengthError] = useState(initialLengthUncertainty);
  const { code, areaUncertainty, formatted } = areaMeasurement(lengthError);

  return (
    <figure className={styles.lab} aria-label="Area of a measured rectangle">
      <div className={styles.sourcePanel}>
        <pre className={styles.measureCode}>{code}</pre>
        <label className={styles.sliderLabel}>
          <span>Length uncertainty</span>
          <strong aria-hidden="true">± {lengthError.toFixed(2)} m</strong>
          <input type="range" min="0" max={maxLengthUncertainty} step={uncertaintyStep}
            value={lengthError} aria-valuetext={`plus or minus ${lengthError.toFixed(2)} metres`}
            onChange={(event) => setLengthError(event.target.valueAsNumber)} />
        </label>
        <ExampleActions code={code} />
      </div>
      <div className={styles.paper}>
        <div className={styles.plotTitle}>Measured area</div>
        <output className={styles.readout} aria-label="Measured area">
          25.00 <span>± {formatted}</span> <small>m²</small>
        </output>
        <div className={styles.ruler} aria-hidden="true">
          <div className={styles.interval} style={{ width: `${areaUncertainty * 100}%` }} />
          <div className={styles.marker} />
        </div>
        <div className={styles.scale} aria-hidden="true">
          <span>24 m²</span><span>25 m²</span><span>26 m²</span>
        </div>
      </div>
    </figure>
  );
}
