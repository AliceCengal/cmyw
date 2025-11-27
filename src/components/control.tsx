import { array_alloc, useControls } from "../utils";

export function ControlBox() {
  const steps = useControls((s) => s.steps);
  const white = useControls((s) => s.white);

  return (
    <div id="control-box">
      <label>
        <span>Steps </span>
        <select
          value={steps}
          onChange={(e) => {
            useControls.setState({ steps: Number(e.target.value) });
          }}
        >
          <option value={7}>6</option>
          <option value={13}>12</option>
          <option value={19}>18</option>
          <option value={25}>24</option>
        </select>
      </label>
      <label>
        <span>White parts </span>
        <select
          value={white}
          onChange={(e) => {
            useControls.setState({ white: Number(e.target.value) });
          }}
        >
          {array_alloc(18).map((_, i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
