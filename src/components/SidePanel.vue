<template>
    <div>
        <div class="sidepanel">
            <el-row class="tac">
                <el-col :span="12">
                    <el-menu default-active="2" class="el-menu-vertical-demo" @open="handleOpen" @close="handleClose">
                        <div class="branding">
                            <img src="../../src/assets/02.png">
                            <span class="branding-text">智图秒析</span>
                        </div>
                        <el-menu-item class="nav-item" @click="handleChange('SmartAnalysis')">
                            <img src="../../src/assets/03.png">
                            <span class="nav-item-text" slot="title">智能分析</span>
                        </el-menu-item>
                        <el-menu-item class="nav-item" @click="handleChange('MyCharts')">
                            <img src="../../src/assets/04.png">
                            <span class="nav-item-text" slot="title">我的图表</span>
                        </el-menu-item>
                        <el-menu-item class="nav-item" @click="handleChange('MyIntroduction')">
                            <img src="../../src/assets/07.png">
                            <span class="nav-item-text" slot="title">简介</span>
                        </el-menu-item>
                    </el-menu>
                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script>
import axios from 'axios';
export default {
    data() {
        return {
            isCollapse: true,
            userInformation: {
                userName: '默认用户名',
                userAvatar: ''
            },
            previewUrl: null,
            tempFile: null,
            isEditing: false,
            defaultUrl: 'https://ts3.tc.mm.bing.net/th?id=OIP-C.mghrU9xStHCKUq1DQfZJBAHaHa&w=236&c=11&rs=1&qlt=90&bgcl=ececec&o=6&pid=PersonalBing&p=0'
        };
    },
    methods: {
        handleOpen(key, keyPath) {
            console.log(key, keyPath);
        },
        handleClose(key, keyPath) {
            console.log(key, keyPath);
        },
        handleChange(pageName) {
            switch (pageName) {
                case 'SmartAnalysis':
                    this.$router.push({ name: 'SmartAnalysis' });
                    break;
                case 'MyCharts':
                    this.$router.push({ name: 'MyCharts' });
                    break;
                case 'MyIntroduction':
                    this.$router.push({ name: 'MyIntroduction' });
                    break;
                default:
                    break;
            }
        },
        showFileInput() {
            document.getElementById('avatar-input').click();
        },

        handleFileChange(e) {
            const file = e.target.files[0];
            if (file) {
                // 图片预览
                const reader = new FileReader();
                reader.onload = (event) => {
                    this.previewUrl = event.target.result;
                    this.userInformation.userAvatar = event.target.result; // 临时存储预览地址
                };
                reader.readAsDataURL(file);
            }
        },
        startEditing() {
            this.isEditing = true;
        },
        updateName(e) {
            this.userInformation.userName = e.target.value;
        },

        handleKeyPress(e) {
            if (e.key === 'Enter') {
                this.saveUserInfo();
            }
        },
        async saveUserInfo() {
            try {
                const formData = new FormData();
                formData.append('userName', this.userInformation.userName);
                // 处理头像上传（如果有新文件）
                const avatarInput = document.getElementById('avatar-input');
                if (avatarInput.files && avatarInput.files[0]) {
                    formData.append('userAvatar', avatarInput.files[0]);
                } else if (this.previewUrl) {
                    // 没有新文件但有预览地址（可能是首次加载的旧地址）
                    formData.append('userAvatar', this.userInformation.userAvatar);
                }

                const response = await axios.post(
                    'http://localhost:12345/api/user/update',
                    formData,
                    {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    }
                );

                if (response.data.code === 0) {
                    this.isEditing = false;
                    // 假设接口成功后返回完整用户数据，这里简化处理
                    this.userInformation = {
                        ...this.userInformation,
                        userName: this.userInformation.userName,
                        userAvatar: this.previewUrl || this.userInformation.userAvatar
                    };
                    console.log('更新成功');
                } else {
                    console.error('更新失败：', response.data.message);
                }
            } catch (error) {
                console.error('请求错误：', error);
            }
        }
    }
}
</script>

<style>
body {
    font-family: "Helvetica Neue", Arial, Helvetica, sans-serif;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    color: #212529;
    text-align: left;
    background-color: #F5F5F5;
}

.branding {
    display: flex;
    position: relative;
    margin-top: 50px;
}

.branding img {
    margin-top: 15px;
}

.branding-text {
    padding: 20px;
    font-size: 20px;
    color: #212529;
}

.el-menu-vertical-demo:not(.el-menu--collapse) {
    width: 250px;
    height: 100%;
    position: fixed;
}

.nav-item {
    display: flex;
    transition: all 0.8s;
}

.nav-item:hover {
    cursor: pointer;
    font-weight: 100;
    margin-left: 6px;
}

.nav-item img {
    width: 25px;
    height: 25px;
    margin-top: 10px;
}

.nav-item-text {
    margin-left: 15px;
}

.nav-item-text:hover {
    cursor: pointer;
}

.sidepanel {
    width: 250px;
    height: 2000px;
    background-color: #ffffff;
    margin-top: -50px;
}

.sidepanel-bottom {
    display: flex;
    bottom: 0;
    position: absolute;
}

.sidepanel-bottom img {
    width: 100px;
    height: 100px;
    border-radius: 50%;
}

.username-container {
    margin-left: 20px;
    margin-top: 40px;
}
</style>