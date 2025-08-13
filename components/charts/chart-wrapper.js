"use client";

import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function ChartWrapper({ type, data, options = {}, title, height = 300, src = "amount" }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    const isPieChart = type === "pie" || type === "doughnut";

    const defaultOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            padding: 20,
            usePointStyle: true,
            color: "#4B5563", // Tailwind gray-700
          },
        },
        tooltip: {
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          titleColor: "white",
          bodyColor: "white",
          borderColor: "#ff6900",
          borderWidth: 1,
          cornerRadius: 8,
          callbacks: isPieChart
            ? {
                label: function (context) {
                  const dataset = context.dataset;
                  const total = dataset.data.reduce((acc, val) => acc + val, 0);
                  const value = dataset.data[context.dataIndex];
                  const percentage = total ? ((value / total) * 100).toFixed(1) : 0;
                  const label = context.label;
                  return `${label}: ${value.toLocaleString()} (${percentage}%)`;
                },
              }
            : {
                label: function (context) {
                  const label = context.dataset.label || "";
                  const value = context.formattedValue || context.raw;
                  return label ? `${label}: ${value}` : value;
                },
              },
        },
      },
      scales:
        type === "line" || type === "bar"
          ? {
              y: {
                beginAtZero: true,
                grid: {
                  color: "rgba(0, 0, 0, 0.1)",
                },
                ticks: {
                  callback: (value) =>
                    src === "amount"
                      ? "KES " + Number(value).toLocaleString()
                      : Number(value).toLocaleString(),
                },
              },
              x: {
                grid: {
                  display: false,
                },
              },
            }
          : undefined,
      ...options,
    };

    chartRef.current = new Chart(ctx, {
      type,
      data,
      options: defaultOptions,
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [type, data, options, src]);

  return (
    <div className="chart-container">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <div style={{ height: `${height}px` }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
