import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Legend, Tooltip);

export default function TrendChart({ chart }) {
  if (!chart) return null;

  const labels = chart?.price?.map((p) => p.year) || [];

  const datasets = [];

  if (chart.price)
    datasets.push({
      label: "Price",
      data: chart.price.map((p) => p.value),
    });

  if (chart.demand)
    datasets.push({
      label: "Demand",
      data: chart.demand.map((d) => d.value),
    });

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5>Trend Analysis</h5>
        <Line data={{ labels, datasets }} />
      </div>
    </div>
  );
}
