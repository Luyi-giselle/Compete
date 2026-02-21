<template>
  <div class="charts">
    <div class="chart-top">
      <el-input v-model="input" placeholder="请输入图表名称"></el-input>
      <el-button type="primary" icon="el-icon-search" @click="search">搜索</el-button>
    </div>
    <div class="chart-list">
      <div class="chart-item" v-for="chart in charts" :key="chart.id">
        <div class="chart-header">
          <h3>图表名称：{{ chart.name }}</h3>
          <h5>图表类型：{{ chart.chartType }}</h5>
          <h5 v-if="chart.genResult">{{ chart.genResult }}</h5>
        </div>
        <div class="chart-container" :ref="'chartContainer' + chart.id" style="width: 400px; height: 400px;"></div>
      </div>
    </div>
    <div class="pagination-container">
      <el-pagination background layout="prev, pager, next" :total="totalCharts" :page-size="pageSize"
        @current-change="handleCurrentPageChange"></el-pagination>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts';
import axios from 'axios';

export default {
  name: 'MyCharts',
  data() {
    return {
      input: '',
      current: 1,
      pageSize: 4,
      charts: [],
      totalCharts: 0,
      sortField: 'createTime',
      sortOrder: 'desc'
    }
  },
  mounted() {
    // 初始化时加载图表数据
    this.loadCharts();
  },
  methods: {
    async loadCharts() {
      try {
        const response = await axios.post('http://localhost:12345/api/chart/my/list/page', {
          current: this.current,
          pageSize: this.pageSize,
          sortField: this.sortField,
          sortOrder: this.sortOrder,
          name: this.input.trim() || undefined
        });

        if (response.data.code === 0) {
          // 清理旧图表实例
          this.charts.forEach(chart => {
            const container = this.$refs[`chartContainer${chart.id}`]?.[0];
            if (container) {
              const oldInstance = echarts.getInstanceByDom(container);
              oldInstance?.dispose();
            }
          });

          this.charts = response.data.data.records;
          this.totalCharts = Number(response.data.data.total);

          // 确保DOM更新后渲染
          this.$nextTick(() => {
            this.renderCharts();
          });
        }
      } catch (error) {
        console.error('获取图表数据失败:', error);
        this.$message.error('获取图表列表失败，请重试');
      }
    },
    search() {
      this.current = 1;
      this.loadCharts();
    },

    handleCurrentPageChange(page) {
      this.current = page;
      this.loadCharts();
    },
    renderCharts() {
      this.charts.forEach(chart => {
        const container = this.$refs[`chartContainer${chart.id}`]?.[0];
        if (!container) {
          console.error('容器未找到', chart.id);
          return;
        }

        if (!chart.genChart) {
          console.error('图表配置为空', chart.id);
          return;
        }

        try {
          const chartOptions = JSON.parse(chart.genChart);
          const chartInstance = echarts.init(container);
          chartInstance.setOption(chartOptions);
          if (chartOptions.title) {
            delete chartOptions.title;
          }

          window.addEventListener('resize', () => {
            chartInstance.resize();
          });
        } catch (parseError) {
          console.error('解析图表配置失败', chart.id, parseError);
          this.$message.error(`图表 ${chart.name} 配置解析失败，请检查数据`);
        }
      });
    }
  }
}
</script>

<style scoped>
.el-input {
  width: 1200px;
  height: 40px;
  margin-top: 15px;
}

.el-button {
  width: 100px;
  height: 40px;
  margin-top: 20px;
  left: 30px;
}

.chart-item {
  border-radius: 4px;
  background-color: #ffffff;
}

.chart-header {
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  margin-left: 10px;
}

.chart-header h5 {
  color: #5C5C5C;
  padding: 5px;
}

.chart-header h3 {
  padding: 5px;
}

.chart-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  /* 每行2列 */
  gap: 20px;
  /* 图表间距 */
  padding: 20px;
}

.chart-container {
  width: 100%;
  /* 自适应父容器宽度 */
  height: 300px;
  margin-top: 10px;
}

.pagination-container {
  left: -200px;
}
</style>