import {Component, HostListener} from '@angular/core';
import {ImportsModule} from './imports';
import {ProductService} from '@/service/productservice';
import * as Highcharts from 'highcharts';

@Component({
    selector: 'data-view-basic-demo',
    templateUrl: './data-view-basic-demo.html',
    styleUrl: './data-view-basic-demo.scss',
    standalone: true,
    imports: [ImportsModule],
    providers: [ProductService]
})
export class DataViewBasicDemo {
    financeData = [
        { name: 'Выручка, руб', today: 500521, yesterday: 480521, change: 4, weekday: 4805121 },
        { name: 'Наличные', today: 300000, yesterday: 300000, change: 0, weekday: 300000 },
        { name: 'Безналичный расчет', today: 100000, yesterday: 100000, change: 0, weekday: 100000 },
        { name: 'Кредитные карты', today: 100521, yesterday: 100521, change: 0, weekday: 100521 },
        { name: 'Средний чек, руб', today: 1300, yesterday: 900, change: 44, weekday: 900 },
        { name: 'Средний гость, руб', today: 1200, yesterday: 800, change: 50, weekday: 800 },
        { name: 'Удаления после оплаты', today: 1000, yesterday: 1100, change: -9, weekday: 900 },
        { name: 'Удаления до оплаты', today: 1300, yesterday: 1300, change: 0, weekday: 900 },
        { name: 'Количество чеков', today: 34, yesterday: 36, change: -6, weekday: 34 },
        { name: 'Количество гостей', today: 34, yesterday: 36, change: -6, weekday: 32 }
    ];
    selectedIndex: number | null = null;

    selectRow(row: any, index: number): void {
        if (this.selectedIndex === index) {
            this.selectedIndex = null;
            return;
        }

        this.selectedIndex = index;

        const data = [row.today, row.yesterday, row.change, row.weekday];
        const containerId = `chart-container-${index}`;

        setTimeout(() => {
            this.renderChart('', data, containerId);
        }, 0);
    }

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent): void {
        const clickedInsideTable = (event.target as HTMLElement).closest('table');
        if (!clickedInsideTable) {
            this.selectedIndex = null;
        }
    }

    renderChart(title: string, data: number[], containerId: string): void {
        if (!data || data.length === 0) {
            const container = document.getElementById(containerId);
            if (container) container.innerHTML = '';
            return;
        }

        const rawMin = Math.min(...data);
        const rawMax = Math.max(...data);

        const minY = rawMin - 1;
        const maxY = rawMax + 1;

        Highcharts.chart(containerId, {
            chart: {
                type: 'line',
                backgroundColor: 'transparent',
                spacing: [10, 10, 10, 10]
            },
            title: {
                text: title,
                style: {
                    fontSize: '16px',
                    fontWeight: 'normal'
                }
            },
            xAxis: {
                categories: ['Сегодня', 'Вчера', 'Изменение (%)', 'Среднее за неделю'],
                lineColor: '#000',
                lineWidth: 2,
                tickLength: 6,
                tickWidth: 1,
                tickColor: '#000',
                tickPosition: 'outside',
                labels: {
                    enabled: false
                },
            },
            yAxis: {
                title: { text: '' },
                gridLineWidth: 0,
                lineColor: '#000',
                lineWidth: 2,
                tickLength: 6,
                tickWidth: 1,
                tickColor: '#000',
                tickPosition: 'outside',
                labels: {
                    enabled: false
                },
                tickInterval: 1,
                min: minY,
                max: maxY
            },
            legend: { enabled: false },
            tooltip: { enabled: false },
            plotOptions: {
                line: {
                    lineWidth: 2,
                    marker: {
                        enabled: true,
                        radius: 5,
                        symbol: 'circle',
                        fillColor: '#28a745',
                        lineColor: '#28a745',
                        lineWidth: 1
                    }
                }
            },
            series: [{
                type: 'line',
                name: title,
                data: data,
                color: '#28a745'
            }],
            credits: { enabled: false }
        });
    }
}
