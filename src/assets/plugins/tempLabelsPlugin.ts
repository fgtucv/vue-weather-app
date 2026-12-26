import type { Plugin } from "chart.js";

export const tempLabelsPlugin: Plugin<'line'> = {
    id: "temp-labels-plugin",
    afterDatasetDraw (chart, { meta, index }) {
        const { ctx } = chart;
        const values = chart.data.datasets[index]?.data;
        if (!values) return;

        ctx.save();
        ctx.font = '700 18px Manrope, sans-serif';
        ctx.fillStyle = '#132A3E';
        ctx.textAlign = 'center'; 
        ctx.textBaseline = 'bottom';

        meta.data.forEach((point, i) => {
            const value = values[i];
            if (typeof value !== "number" || !Number.isFinite(value)) return;
            ctx.fillText(`${value}°`, point.x, point.y - 10)
        })

        ctx.restore()
    }
}