"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { styled, useTheme } from "@mui/material/styles";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";

import { FlexBetween } from "components/flex-box";
import { currency } from "lib/helpers";
import { Sales } from "../types";

const Chart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => (
    <Box p={2}>
      <Skeleton variant="rectangular" height={300} />
    </Box>
  )
});

const StyledSelect = styled(Select)(({ theme }) => ({
  fontSize: 14,
  fontWeight: 500,
  color: theme.palette.grey[600],
  "& fieldset": { border: "0 !important" },
  "& .MuiSelect-select": { padding: 0, paddingRight: "8px !important" }
}));

const categories = {
  weekly: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  monthly: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ]
};

export default function Analytics({ sales }: { sales: Sales }) {
  const theme = useTheme();
  const [selectType, setSelectType] = useState<"monthly" | "weekly">("monthly");

  const monthlySalesData = sales.monthly;

  const weeklySalesData = sales.weekly.map(({ totalSales }) => totalSales);

  const dataList = {
    monthly: [{ name: "Sales", data: monthlySalesData }],
    weekly: [{ name: "Sales", data: weeklySalesData }]
  };

  // GET MAX VALUE FOR CHART
  const maxValue = Math.max(...monthlySalesData, ...weeklySalesData);

  // CHART OPTIONS
  const options: ApexOptions = {
    chart: {
      toolbar: { show: false },
      background: "transparent",
      fontFamily: theme.typography.fontFamily
    },
    dataLabels: { enabled: false },
    colors: [theme.palette.info.main, theme.palette.grey[600]],
    grid: {
      show: true,
      strokeDashArray: 4,
      borderColor: theme.palette.grey[300]
    },
    states: {
      active: { filter: { type: "none" } },
      hover: { filter: { type: "none" } }
    },
    theme: { mode: theme.palette.mode },
    xaxis: {
      categories: categories[selectType],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          fontSize: "14px",
          colors: theme.palette.grey[600]
        }
      }
    },
    yaxis: {
      min: 1,
      max: maxValue,
      show: true,
      tickAmount: maxValue > 5000 ? 5 : 3,
      opposite: theme.direction === "rtl",
      labels: {
        style: {
          fontSize: "14px",
          colors: theme.palette.grey[600]
        },
        formatter: (value) => {
          if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
          return `${Math.ceil(value)}`;
        }
      }
    },
    tooltip: {
      x: { show: false },
      y: { formatter: (value) => currency(value) }
    },
    stroke: {
      colors: ["transparent"]
    },
    plotOptions: {
      bar: {
        borderRadius: 5,
        columnWidth: "45%",
        borderRadiusApplication: "end"
      }
    },
    legend: {
      position: "top",
      fontSize: "14px",
      markers: { shape: "circle" },
      onItemClick: { toggleDataSeries: false },
      itemMargin: { horizontal: 10 }
    },
    responsive: [
      {
        breakpoint: 900,
        options: {
          plotOptions: {
            bar: {
              borderRadius: 5,
              columnWidth: "55%"
            }
          }
        }
      },
      {
        breakpoint: 700,
        options: {
          chart: { height: 550 },
          plotOptions: {
            bar: {
              borderRadius: 5,
              horizontal: true,
              columnWidth: "35%"
            }
          },
          xaxis: {
            min: 0,
            max: maxValue,
            tickAmount: maxValue > 5000 ? 5 : 3,
            labels: {
              show: true,
              style: { fontSize: "14px", colors: theme.palette.grey[600] },
              formatter: (value: number) => {
                if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
                return `${Math.ceil(value)}`;
              }
            }
          },
          yaxis: {
            show: true,
            labels: {
              show: true,
              style: {
                fontSize: "14px",
                colors: theme.palette.grey[600]
              }
            }
          }
        }
      }
    ]
  };

  return (
    <Card>
      <FlexBetween p={4}>
        <Typography variant="h5">Sales Analytics</Typography>

        <StyledSelect
          value={selectType}
          IconComponent={() => <KeyboardArrowDown />}
          onChange={(e) => setSelectType(e.target.value as "monthly" | "weekly")}
        >
          <MenuItem value="monthly">Monthly</MenuItem>
          <MenuItem value="weekly">Weekly</MenuItem>
        </StyledSelect>
      </FlexBetween>

      <Box p={2}>
        <Chart type="bar" height={300} series={dataList[selectType]} options={options} />
      </Box>
    </Card>
  );
}
