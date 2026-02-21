<template>
    <div class="nav-right">
        <div class="content-page">
            <div class="content-detail" v-if="activePage === 'smartAnalysis'">
                <div class="title">
                    <h3>智能分析</h3>
                </div>
                <div class="form-item">
                    <div class="form-detail">
                        <span class="form-detail-span">分析目标</span>
                        <input class="input1" type="textarea" :rows="2" placeholder="请输入你的分析需求，比如：分析网站用户的增长情况"
                            v-model="goal">
                    </div>
                    <div class="form-detail">
                        <span class="form-detail-span">图表名称</span>
                        <input class="input2" v-model="name" placeholder="请输入图表名称">
                    </div>
                    <div class="form-detail">
                        <span class="form-detail-span">图表类型</span>
                        <el-select class="form-detail-text" v-model="chartType" slot="prepend" placeholder="请选择">
                            <el-option label="折线图" value="折线图"></el-option>
                            <el-option label="柱状图" value="柱状图"></el-option>
                            <el-option label="堆叠图" value="堆叠图"></el-option>
                            <el-option label="饼图" value="饼图"></el-option>
                            <el-option label="雷达图" value="雷达图"></el-option>
                        </el-select>
                    </div>
                    <div class="form-detail">
                        <span class="form-detail-span">原始数据</span>
                        <div class="upload">
                            <el-upload class="upload-demo" :action="uploadUrl" :on-change="handleFileChange" multiple>
                                <el-button slot="trigger" size="small" type="primary">上传csv文件</el-button>
                            </el-upload>
                        </div>
                    </div>
                    <div class="form-bottom">
                        <el-button class="submit-button" type="primary" v-if="!isLoading"
                            @click="handleSubmit">提交</el-button>
                        <el-button class="present" type="primary" :loading="true" v-if="isLoading">提交</el-button>
                        <el-button class="reset-button" type="primary" plain @click="reset">重置</el-button>
                    </div>
                </div>
                <div class="right-top">
                    <div class="title">
                        <h3>分析结论</h3>
                    </div>
                    <div class="analysis">
                        <div class="top-text" v-show="!isLoading && !genResult">
                            <span>请先在左侧进行提交</span>
                        </div>
                        <div class="loading-icon" v-show="isLoading">
                            <i class="el-icon-loading"></i>
                        </div>
                        <div class="analysis-text" v-html="genResult"></div>
                    </div>
                </div>
                <div class="right-box">
                    <div class="title">
                        <h3>可视化图表</h3>
                    </div>
                    <div class="analysis">
                        <div class="top-text" v-show="!isLoading && !genResult">
                            <span>请先在左侧进行提交</span>
                        </div>
                        <div class="loading-icon" v-show="isLoading">
                            <i class="el-icon-loading"></i>
                        </div>
                        <div class="chart-container" style="width: 600px; height: 370px;" ref="chartContainer"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import 'element-ui/lib/theme-chalk/index.css';
import axios from 'axios';

export default {
    data() {
        return {
            activePage: 'smartAnalysis',
            goal: '',
            chartType: '',
            name: '',
            file: null,
            isLoading: false,
            genResult: '',
            genChart: null,
            uploadUrl: 'http://localhost:12345/api/chart/gen'
        };
    },
    mounted() {
        this.genChart = echarts.init(this.$refs.chartContainer);
        window.addEventListener('resize', () => this.genChart.resize());
    },
    methods: {
        handleFileChange(file) {
            this.file = file.raw;
        },
        async handleSubmit() {
            this.isLoading = true;
            try {
                const formData = new FormData();
                formData.append('file', this.file);
                formData.append('name', this.name);
                formData.append('chartType', this.chartType);
                formData.append('goal', this.goal);
                const response = await axios.post(this.uploadUrl, formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    },
                    withCredentials: true // 携带cookie（如果需要）
                });

                if (response.data.code === 0) {
                    this.genResult = response.data.data.genResult;

                    // 解析后端返回的图表配置（字符串转对象）
                    const chartOptionsStr = response.data.data.genChart;
                    let chartOptions;
                    try {
                        chartOptions = JSON.parse(chartOptionsStr);
                    } catch (error) {
                        this.$message.error('图表配置解析失败，请检查后端返回数据');
                        return;
                    }

                    if (this.genChart && !this.genChart.isDisposed()) {
                        this.genChart.setOption(chartOptions);
                    }
                    this.$message.success('图表生成成功');
                } else {
                    this.$message.error(response.data.message || '图表生成失败');
                }
            } catch (error) {
                this.$message.error('请求出错：' + (error.response?.data?.message || error.message));
                console.error(error);
            } finally {
                this.isLoading = false;
            }
        },
        reset() {
            this.goal = '';
            this.chartType = '';
            this.name = '';
            this.file = null;
            this.genResult = '';
            if (this.genChart && !this.genChart.isDisposed()) {
                this.genChart.clear();
            }
        },
    },
    beforeDestroy() {
        if (this.genChart) {
            this.genChart.dispose();
        }
    }
};
</script>

<style>
.nav-right {
    width: 100%;
    margin-left: 270px;
    display: flex;
    flex-direction: column;
    transition: width 0.3s ease;
    position: fixed;
}

.content-page {
    flex: 1;
    display: flex;
    margin-left: 30px;
}

.content-detail {
    width: 700px;
    height: 800px;
    border: 1px solid #fff;
    background-color: #FFFFFF;
    border-radius: 10px;
    margin-top: 20px;
}

.title {
    border: 1px solid #F5F5F5;
    border-radius: 10px 10px 0 0;
    height: 70px;
    display: flex;
}

.title h3 {
    margin-top: 20px;
    margin-left: 10px;
}

.form-detail {
    display: flex;
}

.input1 {
    width: 500px;
    height: 50px;
    margin-left: 30px;
    margin-top: 50px;
    border: 1px solid #DCDFE6;
    border-radius: 5px;

}

.input1::placeholder {
    color: #C0C4CC;
    font-size: 14px;
}

.input1:focus {
    border: 1px solid #99CBFF;
}

.input2 {
    width: 500px;
    height: 40px;
    margin-left: 30px;
    margin-top: 55px;
    padding: 10px;
    border: 1px solid #DCDFE6;
    border-radius: 5px;
}

.input2::placeholder {
    color: #C0C4CC;
    font-size: 14px;
}

.input2:focus {
    border: 1px solid #99CBFF;
}

.form-detail-span {
    margin-left: 20px;
    margin-top: 60px;
}

.form-detail-text {
    margin-left: 20px;
    margin-top: 40px;
    width: 520px;
    height: 50px;
    padding: 10px;
}

.form-bottom {
    display: flex;
    margin-top: 200px;
    margin-left: 20px;
}

.present {
    width: 100px;
    height: 40px;
    border-radius: 5px;
}

.submit-button {
    width: 100px;
    height: 40px;
    border-radius: 5px;
}

.reset-button {
    position: absolute;
    width: 100px;
    height: 40px;
    border-radius: 5px;
    left: 150px;
}

.right-top {
    width: 600px;
    height: auto;
    border: 1px solid #EEEEEE;
    background-color: #FFFFFF;
    border-radius: 10px;
    margin-left: 730px;
    margin-top: -695px;
}


.right-box {
    width: 600px;
    height: auto;
    border: 1px solid #EEEEEE;
    background-color: #FFFFFF;
    border-radius: 10px;
    margin-left: 730px;
    margin-top: 50px;
}


.top-text {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 30px;
    font-size: 16px;
}

.branding {
    display: flex;
    position: relative;
    margin-left: 15px;
}

.branding img {
    margin-left: 10px;
    width: 30px;
    height: 30px;
}

.branding-text {
    padding: 20px;
    font-size: 20px;
    color: #212529;
}

.upload-demo {
    width: 260px;
    margin-left: 30px;
    margin-top: 55px;
}

.loading-icon .el-icon-loading {
    margin-left: 20px;
    margin-top: 20px;
}

.analysis-text {
    padding: 20px;
}

.analysis {
    position: relative;
    height: auto;
    overflow: visible;
}

.chart-container {
    padding: 20px;
}
</style>