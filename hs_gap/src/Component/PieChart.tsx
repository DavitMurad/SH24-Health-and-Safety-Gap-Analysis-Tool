import { useMemo, useRef } from "react";
import * as d3 from "d3";
import "../css/pie-chart.css";

type DataItem = {
  name: string;
  value: number;
};

type PieChartProps = {
  width: number;
  height: number;
  data: DataItem[];
};

const MARGIN_X = 150;
const MARGIN_Y = 50;
const INFLEXION_PADDING = 20;

const colors = [
  "#e0ac2b",
  "#e85252",
  "#6689c6",
  "#9a6fb0",
  "#a53253",
  "#69b3a2",
];

const PieChart = ({ width, height, data }: PieChartProps) => {
  const ref = useRef<SVGGElement>(null);

  const radius = Math.min(width - 2 * MARGIN_X, height - 2 * MARGIN_Y) / 2;

  const pie = useMemo(() => {
    const pieGenerator = d3.pie<DataItem>().value((d) => d.value);
    return pieGenerator(data);
  }, [data]);

  const arcGenerator = useMemo(
    () =>
      d3
        .arc<d3.PieArcDatum<DataItem>>()
        .innerRadius(0)
        .outerRadius(radius),
    [radius]
  );

  const shapes = pie.map((grp, i) => {
    const slicePath = arcGenerator(grp);
    if (!slicePath) {
      console.error("Invalid slicePath for", grp);
      return null;
    }

    const centroid = arcGenerator.centroid(grp);

    const inflexionArcGenerator = d3
      .arc<d3.PieArcDatum<DataItem>>()
      .innerRadius(radius + INFLEXION_PADDING)
      .outerRadius(radius + INFLEXION_PADDING);
    const inflexionPoint = inflexionArcGenerator.centroid(grp);

    const isRightLabel = inflexionPoint[0] > 0;
    const labelPosX = inflexionPoint[0] + 50 * (isRightLabel ? 1 : -1);
    const textAnchor = isRightLabel ? "start" : "end";
    const label = grp.data.name + " (" + grp.value + ")";

    return (
      <g
        key={i}
        className="slice"
        onMouseEnter={() => {
          ref.current?.classList.add("hasHighlight");
        }}
        onMouseLeave={() => {
          ref.current?.classList.remove("hasHighlight");
        }}
      >
        <path d={slicePath} fill={colors[i]} />
        <circle cx={centroid[0]} cy={centroid[1]} r={2} />
        <line
          x1={centroid[0]}
          y1={centroid[1]}
          x2={inflexionPoint[0]}
          y2={inflexionPoint[1]}
          stroke="black"
          fill="black"
        />
        <line
          x1={inflexionPoint[0]}
          y1={inflexionPoint[1]}
          x2={labelPosX}
          y2={inflexionPoint[1]}
          stroke="black"
          fill="black"
        />
        <text
          x={labelPosX + (isRightLabel ? 2 : -2)}
          y={inflexionPoint[1]}
          textAnchor={textAnchor}
          dominantBaseline="middle"
          fontSize={14}
        >
          {label}
        </text>
      </g>
    );
  });

  return (
    <svg width={width} height={height} style={{ display: "inline-block" }}>
      <g
        transform={`translate(${width / 2}, ${height / 2})`}
        className="container"
        ref={ref}
      >
        {shapes}
      </g>
    </svg>
  );
};

export default PieChart;
