import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

interface BarChartProps {
  series?: number[];
  categories?: string[];
}

const BarChart: React.FC<BarChartProps> = ({
  series = [268.4, 115.6, 100.4, 97.4, 5],
  categories = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'],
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
        barHeight: "50%",
        borderRadius: 2,
      },
    },
    colors: ["#5B8DEE"],
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: categories,
      min: 0,
      max: 100,
      tickAmount: 4,
      position: 'top',
      labels: {
        style: {
          fontSize: '10px',
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          fontSize: '8px',
          colors: ['#4B5563'],
        },
        maxWidth: 100,
      },
    },
    tooltip: {
      enabled: true,
      y: {
        formatter: function(val: number) {
          return val.toFixed(1);
        }
      }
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
      height={220}
    />
  );
};

export default BarChart;









// import ReactApexChart from "react-apexcharts";
// import { ApexOptions } from "apexcharts";

// interface BarChartProps {
//   series?: number[];
//   categories?: string[];
// }

// const BarChart: React.FC<BarChartProps> = ({
//   series = [268.4, 115.6, 100.4, 97.4, 5],
//   categories = ['Central Area', 'Bukit Merah', 'Central Water Catchment', 'Marine Parade', 'Outram'],
// }) => {
//   const chartOptions: ApexOptions = {
//     chart: {
//       type: 'bar',
//       height: 250,
//       fontFamily: 'Poppins, Arial, sans-serif',
//       toolbar: {
//         show: false,
//       },
//       offsetX: -10,
//     },
//     grid: {
//       borderColor: '#f2f6f7',
//       padding: {
//         right: 10,
//         left: 5,
//       },
//     },
//     plotOptions: {
//       bar: {
//         horizontal: true,
//         barHeight: "50%",
//         borderRadius: 2,
//       },
//     },
//     colors: ["#5B8DEE"],
//     dataLabels: {
//       enabled: false,
//     },
//     xaxis: {
//       categories: categories,
//       labels: {
//         style: {
//           fontSize: '10px',
//         },
//       },
//     },
//     yaxis: {
//       labels: {
//         style: {
//           fontSize: '8px',
//           colors: ['#4B5563'],
//         },
//         maxWidth: 100,
//       },
//     },
//     tooltip: {
//       enabled: true,
//       y: {
//         formatter: function(val: number) {
//           return val.toFixed(1);
//         }
//       }
//     },
//   };

//   const chartSeries = [
//     {
//       name: 'Sessions',
//       data: series,
//     },
//   ];

//   return (
//     <ReactApexChart
//       options={chartOptions}
//       series={chartSeries}
//       type="bar"
//       width={165}
//       height={220}
//     />
//   );
// };

// export default BarChart;








// import ReactApexChart from "react-apexcharts";
// import { ApexOptions } from "apexcharts";

// interface BarChartProps {
//   series?: number[];
//   categories?: string[];
// }

// const BarChart: React.FC<BarChartProps> = ({
//   series = [400, 430, 470, 540, 1100],
//   categories = ['Central Area', 'Bukit Merah', 'Central Water ', 'Marine Parade', 'Outram'],
// }) => {
//   const chartOptions: ApexOptions = {
//     chart: {
//       type: 'bar',
//       height: 250,
//       fontFamily: 'Poppins, Arial, sans-serif',
//       toolbar: {
//         show: false,
//       },
//       offsetX: -10,
//     },
//     grid: {
//       borderColor: '#f2f6f7',
//       padding: {
//         right: 10,
//         left: 5,
//       },
//     },
//     plotOptions: {
//       bar: {
//         horizontal: true,
//         barHeight: "20%",
//         borderRadius: 1,
//       },
//     },
//     colors: ["#7a46fd"],
//     dataLabels: {
//       enabled: false,
//     },
//     xaxis: {
//       categories: categories,
//       labels: {
//         style: {
//           fontSize: '10px',
//         },
//       },
//     },
//     yaxis: {
//       labels: {
//         style: {
//           fontSize: '9px',
//         },
//         maxWidth: 80,
//       },
//     },
//   };

//   const chartSeries = [
//     {
//       name: 'Sessions',
//       data: series,
//     },
//   ];

//   return (
//     <ReactApexChart
//       options={chartOptions}
//       series={chartSeries}
//       type="bar"
//       width={165}
//       height={250}
//     />
//   );
// };

// export default BarChart;
