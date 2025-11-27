import w3color from "../libs/w3color/mod";
import {
  array_alloc,
  max_100_color,
  useControls,
  useFocusInfo,
} from "../utils";

export function ColorGrid() {
  const row_count = useControls((s) => s.steps);
  const row_height = 100 / (row_count - 1);
  const p_w = useControls((s) => s.white);

  return (
    <div className="triangle color-grid">
      {array_alloc(row_count).flatMap((_, i) => {
        const col_count = i + 1;
        const f_cyan = row_count - i - 1;

        return array_alloc(col_count).map((_, j) => {
          const left_offset =
            j * row_height + ((row_count - i - 1) * row_height) / 2;
          const f_magenta = i - j;
          const f_yellow = j;
          const f_black = 0;
          const [f_c2, f_m2, f_y2] = max_100_color(
            f_cyan,
            f_magenta,
            f_yellow,
            p_w
          );
          const bg_color = w3color(
            `cmyk(${f_c2}, ${f_m2}, ${f_y2}, ${f_black})`,
            undefined
          ).toRgbString();

          return (
            <div
              key={`${i}-${j}`}
              className="hexagon"
              style={{
                position: "absolute",
                transform: "translate(-50%, -50%)",
                top: `${i * row_height}%`,
                left: `${left_offset}%`,
                width: `${row_height}%`,
                backgroundColor: bg_color,
              }}
              onClick={() => {
                useFocusInfo.setState({
                  cyan: f_cyan,
                  magenta: f_magenta,
                  yellow: f_yellow,
                });
              }}
            ></div>
          );
        });
      })}
    </div>
  );
}
