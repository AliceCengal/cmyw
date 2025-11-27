import w3color from "../libs/w3color/mod";
import {
  max_100_color,
  simplified_ratios,
  useControls,
  useFocusInfo,
} from "../utils";

export function FocusInfoBox() {
  const { cyan, magenta, yellow } = useFocusInfo();
  const p_w = useControls((s) => s.white);

  const [f_c2, f_m2, f_y2] = max_100_color(cyan, magenta, yellow, p_w);
  const [p_c, p_m, p_y, p_w2] = simplified_ratios([cyan, magenta, yellow, p_w]);
  const f_black = 0;

  // const f_w = p_w == 0 ? 0 : 1 - f_c2 - f_m2 - f_y2;
  const color = w3color(
    `cmyk(${f_c2}, ${f_m2}, ${f_y2}, ${f_black})`,
    undefined
  );
  const bg_color = color.toRgbString();

  return (
    <div id="info-box">
      <h1>CMYW</h1>
      <div
        id="info-sample"
        style={{
          backgroundColor: bg_color,
          color: color.isDark() ? "white" : "black",
          paddingBlock: "16px",
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        RGB {color.toHexString()}
      </div>
      <div style={TABLE_STYLE}>
        <span></span>
        <span>C</span>
        <span>M</span>
        <span>Y</span>
        <span>W</span>

        <span>ratio</span>
        <span>{f_c2.toPrecision(2)}</span>
        <span>{f_m2.toPrecision(2)}</span>
        <span>{f_y2.toPrecision(2)}</span>
        <span></span>

        {/* <span>parts</span>
        <span>{cyan}</span>
        <span>{magenta}</span>
        <span>{yellow}</span> */}

        <span>parts</span>
        <span>{p_c}</span>
        <span>{p_m}</span>
        <span>{p_y}</span>
        <span>{p_w2}</span>
      </div>
    </div>
  );
}

const TABLE_STYLE = {
  display: "grid",
  gridTemplateColumns: "auto 1fr 1fr 1fr 1fr",
  columnGap: "16px",
};
