import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";
import { API_ENDPOINTS, buildApiUrl } from './data/url';

const DonutChart: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chartInstance = echarts.init(chartRef.current!, "white");

    const option: echarts.EChartsOption = {
      tooltip: {
        trigger: "item",
      },
      legend: {
        top: "5%",
        left: "center",
      },
      series: [
        {
          name: "Access From",
          type: "pie",
          radius: ["40%", "70%"],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: "#fff",
            borderWidth: 2,
          },
          label: {
            show: false,
            position: "center",
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 40,
              fontWeight: "bold",
            },
          },
          labelLine: {
            show: false,
          },
          data: [
            { value: 1048, name: "Data1" },
            { value: 735, name: "Data2" },
            { value: 580, name: "Data3" },
            { value: 484, name: "Data4" },
            { value: 300, name: "Data5" },
          ],
        },
      ],
    };

    chartInstance.setOption(option);

    // Resize chart on window resize
    const handleResize = () => chartInstance.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chartInstance.dispose();
    };
  }, []);

  return (
    <div
      ref={chartRef}
      style={{ width: "100%", height: "400px" }} // Adjust as needed
    ></div>
  );
};

export default DonutChart;
