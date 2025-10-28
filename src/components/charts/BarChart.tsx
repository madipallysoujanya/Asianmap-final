import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

interface BarChartProps {
  series?: number[];
  categories?: string[];
}

const BarChart: React.FC<BarChartProps> = ({
  series = [400, 430, 470, 540, 1100],
  categories = ['Central Area', 'Bukit Merah', 'Central Water ', 'Marine Parade', 'Outram'],
}) => {
  const chartOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height: 250,
      fontFamily: 'Poppins, Arial, sans-serif',
      toolbar: {
        show: false,
      },
      offsetX: -10,
    },
    grid: {
      borderColor: '#f2f6f7',
      padding: {
        right: 10,
        left: 5,
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: "20%",
        borderRadius: 1,
      },
    },
    colors: ["#7a46fd"],
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: categories,
      labels: {
        style: {
          fontSize: '10px',
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          fontSize: '9px',
        },
        maxWidth: 80,
      },
    },
  };

  const chartSeries = [
    {
      name: 'Sessions',
      data: series,
    },
  ];

  return (
    <ReactApexChart
      options={chartOptions}
      series={chartSeries}
      type="bar"
      width={165}
      height={250}
    />
  );
};

export default BarChart;
