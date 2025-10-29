import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

interface PieChartProps {
  series?: number[];
  labels?: string[];
}

const PieChart: React.FC<PieChartProps> = ({
  series = [18.4, 35.3, 11.2, 15.6, 10.5],
  labels = ["0-14", "15-24", "25-54", "55-64", "65 and above"],
}) => {
  const chartOptions: ApexOptions = {
    chart: { height: 280, type: "donut" },
    plotOptions: { pie: { startAngle: -90, endAngle: 270 } },
    dataLabels: { enabled: false },
    fill: { type: "gradient" },
    legend: { show: false },
    colors: ["#7a46fd", "#e03db4", "#e5971a", "#28b870", "#00b0e6"],
    labels: labels,
    title: {
      // text: "Age Demographics",
      align: "left",
      style: { fontSize: "13px", fontWeight: "bold", color: "#8c9097" }
    },
    responsive: [{
      breakpoint: 480,
      options: { chart: { height: 250 } }
    }]
  };

  const CustomLegend = () => {
    const firstLine = labels.slice(0, 3);
    const secondLine = labels.slice(3);

    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: '8px',
        gap: '6px',
        fontSize: '11px'
      }}>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          {firstLine.map((label, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{
                width: '10px', height: '10px',
                backgroundColor: chartOptions.colors![i] as string, borderRadius: '50%'
              }}/>
              <span style={{ color: '#333', whiteSpace: 'nowrap' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          {secondLine.map((label, i) => (
            <div key={i+3} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{
                width: '10px', height: '10px',
                backgroundColor: chartOptions.colors![i+3] as string, borderRadius: '50%'
              }}/>
              <span style={{ color: '#333', whiteSpace: 'nowrap' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div>
      <ReactApexChart
        options={chartOptions}
        series={series}
        type="donut"
        height={280}
      />
      <CustomLegend />
    </div>
  );
};

export default PieChart;
