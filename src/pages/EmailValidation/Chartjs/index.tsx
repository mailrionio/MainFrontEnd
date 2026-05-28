import { VictoryPie } from "victory-pie";

interface ChartJSProps {
  data: { x: string; y: number }[];
  colorPallete: {
    name: string;
    color: string;
  }[];
}

const ChartJS = ({ data, colorPallete }: ChartJSProps) => {
  const calculatePercentage = (data: { x: string; y: number }[]) => {
    const total = data.reduce((acc, cur) => acc + cur.y, 0);
    return data.map((d) => ({
      ...d,
      percent: Math.round((d.y / total) * 100),
    }));
  };

  const enrichedData = calculatePercentage(data);

  return (
    <div className="hidden md:flex flex-col items-center ml-5 mb-5 space-y-6">
      {/* Victory Pie Chart */}
      <div className="relative w-full max-w-xs">
        <VictoryPie
          data={enrichedData}
          labels={enrichedData.map((d) => `${d.x} (${d.percent}%)`)}
          colorScale={colorPallete.map((c) => c.color)}
          radius={100}
          animate={{ duration: 2000 }}
          containerComponent={<div className="h-64 -mt-8" />}
        />
      </div>

      {/* Color Legend */}
      <div className="flex flex-wrap items-center gap-4 max-w-md">
        {colorPallete.map((c) => (
          <div
            key={c.name}
            className="flex items-center gap-1.5 text-sm font-medium text-muted"
          >
            <div
              className="w-3.5 h-3.5 rounded"
              style={{ backgroundColor: c.color }}
            />
            <span>{c.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChartJS;