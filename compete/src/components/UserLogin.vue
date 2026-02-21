<template>
  <div class="outCont">
    <div class="cont" :class="{ 's--signup': isSignup }">
      <div class="form sign-in">
        <h2>欢迎来到<span class="signInText">智图秒析</span></h2>
        <label>
          <span>账号</span>
          <input v-model="userAccount" />
        </label>
        <label>
          <span>密码</span>
          <input v-model="userPassword" />
        </label>
        <p class="forgot-pass">忘记密码？</p>
        <button class="submit" @click="toLogin">登录</button>
      </div>
      <div class="sub-cont">
        <div class="img">
          <div class="img__text m--up">
            <h2>无账号？</h2>
            <p>注册后探索吧！</p>
          </div>
          <div class="img__text m--in">
            <h2>已有账号？</h2>
            <p>如果您已有账号，登录即可！</p>
          </div>
          <div class="img__btn" @click="toggleSignup">
            <span class="m--up">去注册</span>
            <span class="m--in">去登录</span>
          </div>
        </div>
        <div class="form sign-up">
          <label>
            <span>账号</span>
            <input v-model="userAccount" />
          </label>
          <label>
            <span>密码</span>
            <input v-model="userPassword" />
          </label>
          <label>
            <span>确认密码</span>
            <input v-model="checkPassword" />
          </label>
          <button class="submit" @click="toRegister">注册</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex';
import axios from 'axios';

axios.defaults.withCredentials = true;

// function userLoginUsingPOST(body, options = {}) {
//   return axios({
//     url: '/api/user/login', // 请求路径
//     method: 'POST', // 请求方法
//     headers: {
//       'Content-Type': 'application/json', // 请求头
//     },
//     data: body, // 请求体
//     ...options,
//   });
// }

export default {
  data() {
    return {
      userAccount: '',
      userPassword: '',
      checkPassword: '',
      isSignup: false,
      loading: false
    };
  },
  methods: {
    ...mapActions(['login']),
    async toLogin() {
      // if (!this.userAccount || !this.userPassword) {
      //   console.error('账号和密码不能为空');
      //   return;
      // }
      const loginData = { userAccount: this.userAccount, userPassword: this.userPassword };
      if (this.loading) return;
      this.loading = true;
      try {
        const response = await axios.post('http://localhost:12345/api/user/login', loginData, {
          withCredentials: true, // 启用 Cookie
        });

        if (response.data.code === 0) {
          this.$message.success("登录成功");
          this.showToast = true;
          this.toastMessage = '登录成功！';
          this.$store.commit('setLoggedIn', true);
          this.$router.push({ name: 'SmartAnalysis' });
        } else {
          console.error('登录失败:', response.data.message);
          alert(response.data.message);
        }
      } catch (error) {
        console.error('登录请求出错:', error);
        alert('登录请求失败，请检查网络或稍后重试');
      }
    },
    // toLogin() {
    //   this.$router.push({ name: '' });
    //   const admin = { userAccount: this.userAccount, userPassword: this.userPassword };
    //   this.login(admin);
    //   this.$router.push('/smart-analysis');
    // },
    async toRegister() {
      if (this.userPassword !== this.checkPassword) {
        console.error('两次输入的密码不一致');
        return;
      }

      const registerData = {
        userAccount: this.userAccount,
        userPassword: this.userPassword,
        checkPassword: this.checkPassword
      };

      try {
        const response = await axios.post('http://localhost:12345/api/user/register', registerData, {
          withCredentials: true, // 启用 Cookie
        });

        if (response.data.code === 0) {
          this.$message.success("注册成功");
          this.isSignup = false;
        } else {
          console.error('注册失败:', response.data.message);
        }
      } catch (error) {
        console.error('注册请求出错:', error);
      }
    },
    toggleSignup() {
      this.isSignup = !this.isSignup;
    },
  }
};
</script>

<style>
*,
*:before,
*:after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Open Sans', Helvetica, sans-serif;
}

.outCont {
  font-family: 'Open Sans', Helvetica, Arial, sans-serif;
  background: #162561;
  background-image: radial-gradient(circle at 20% 100%,
      rgba(184, 184, 184, 0.1) 0%,
      rgba(184, 184, 184, 0.1) 33%,
      rgba(96, 96, 96, 0.1) 33%,
      rgba(96, 96, 96, 0.1) 66%,
      rgba(7, 7, 7, 0.1) 66%,
      rgba(7, 7, 7, 0.1) 99%),
    linear-gradient(40deg, #040a22, #162561, #202e64, #6f7aa6);
  background-repeat: no-repeat;
  background-size: cover;
  background-attachment: fixed;
  height: 100%;
  /* 设置最小高度，防止内容较少时背景显示异常 */
  min-height: 100vh;
}

input,
button {
  border: none;
  outline: none;
  background: none;
  font-family: 'Open Sans', Helvetica, Arial, sans-serif;
}

.tip {
  font-size: 20px;
  margin: 40px auto 50px;
  text-align: center;
}

.cont {
  overflow: hidden;
  position: relative;
  width: 900px;
  height: 550px;
  top: 150px;
  margin: 0 auto 100px;
  background-color: #fff;
}

.form {
  position: relative;
  width: 640px;
  height: 100%;
  -webkit-transition: -webkit-transform 1.2s ease-in-out;
  transition: -webkit-transform 1.2s ease-in-out;
  transition: transform 1.2s ease-in-out;
  transition: transform 1.2s ease-in-out, -webkit-transform 1.2s ease-in-out;
  padding: 50px 30px 0;
}

.sub-cont {
  overflow: hidden;
  position: absolute;
  left: 640px;
  top: 0;
  width: 900px;
  height: 100%;
  padding-left: 260px;
  background: #fff;
  -webkit-transition: -webkit-transform 1.2s ease-in-out;
  transition: -webkit-transform 1.2s ease-in-out;
  transition: transform 1.2s ease-in-out;
  transition: transform 1.2s ease-in-out, -webkit-transform 1.2s ease-in-out;
}

.cont.s--signup .sub-cont {
  -webkit-transform: translate3d(-640px, 0, 0);
  transform: translate3d(-640px, 0, 0);
}

button {
  display: block;
  margin: 0 auto;
  width: 260px;
  height: 36px;
  border-radius: 30px;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
}

.img {
  overflow: hidden;
  z-index: 2;
  position: absolute;
  left: 0;
  top: 0;
  width: 260px;
  height: 100%;
  padding-top: 360px;
}

.img:before {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  width: 900px;
  height: 100%;
  background-image: url("../../src/assets/01.png");
  background-size: cover;
  -webkit-transition: -webkit-transform 1.2s ease-in-out;
  transition: -webkit-transform 1.2s ease-in-out;
  transition: transform 1.2s ease-in-out;
  transition: transform 1.2s ease-in-out, -webkit-transform 1.2s ease-in-out;
}

.img:after {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
}

.cont.s--signup .img:before {
  -webkit-transform: translate3d(640px, 0, 0);
  transform: translate3d(640px, 0, 0);
}

.img__text {
  z-index: 2;
  position: absolute;
  left: 0;
  top: 50px;
  width: 100%;
  padding: 0 20px;
  text-align: center;
  color: #fff;
  -webkit-transition: -webkit-transform 1.2s ease-in-out;
  transition: -webkit-transform 1.2s ease-in-out;
  transition: transform 1.2s ease-in-out;
  transition: transform 1.2s ease-in-out, -webkit-transform 1.2s ease-in-out;
}

.img__text h2 {
  margin-bottom: 10px;
  font-weight: normal;
}

.img__text p {
  font-size: 14px;
  line-height: 1.5;
}

.cont.s--signup .img__text.m--up {
  -webkit-transform: translateX(520px);
  transform: translateX(520px);
}

.img__text.m--in {
  -webkit-transform: translateX(-520px);
  transform: translateX(-520px);
}

.cont.s--signup .img__text.m--in {
  -webkit-transform: translateX(0);
  transform: translateX(0);
}

.img__btn {
  overflow: hidden;
  z-index: 2;
  position: relative;
  width: 100px;
  height: 36px;
  margin: 0 auto;
  background: transparent;
  color: #fff;
  text-transform: uppercase;
  font-size: 15px;
  cursor: pointer;
}

.img__btn:after {
  content: '';
  z-index: 2;
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  border: 2px solid #fff;
  border-radius: 30px;
}

.img__btn span {
  position: absolute;
  left: 0;
  top: 0;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  width: 100%;
  height: 100%;
  -webkit-transition: -webkit-transform 1.2s;
  transition: -webkit-transform 1.2s;
  transition: transform 1.2s;
  transition: transform 1.2s, -webkit-transform 1.2s;
}

.img__btn span.m--in {
  -webkit-transform: translateY(-72px);
  transform: translateY(-72px);
}

.cont.s--signup .img__btn span.m--in {
  -webkit-transform: translateY(0);
  transform: translateY(0);
}

.cont.s--signup .img__btn span.m--up {
  -webkit-transform: translateY(72px);
  transform: translateY(72px);
}

h2 {
  width: 100%;
  font-size: 26px;
  text-align: center;
}

label {
  display: block;
  width: 260px;
  margin: 25px auto 0;
  text-align: center;
}

label span {
  font-size: 12px;
  color: #7A7374;
  text-transform: uppercase;
}

input {
  display: block;
  width: 100%;
  margin-top: 5px;
  padding-bottom: 5px;
  font-size: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.4);
  text-align: center;
}

.forgot-pass {
  margin-top: 15px;
  text-align: center;
  font-size: 12px;
  color: #C04851;
}

.forgot-pass:hover {
  cursor: pointer;
}

.submit {
  margin-top: 40px;
  margin-bottom: 20px;
  background: #d4af7a;
  text-transform: uppercase;
}

.fb-btn {
  border: 2px solid #d3dae9;
  color: #8fa1c7;
}

.fb-btn span {
  font-weight: bold;
  color: #455a81;
}

.sign-in {
  -webkit-transition-timing-function: ease-out;
  transition-timing-function: ease-out;
}

.signInText {
  color: #1772B4;
}

.cont.s--signup .sign-in {
  -webkit-transition-timing-function: ease-in-out;
  transition-timing-function: ease-in-out;
  -webkit-transition-duration: 1.2s;
  transition-duration: 1.2s;
  -webkit-transform: translate3d(640px, 0, 0);
  transform: translate3d(640px, 0, 0);
}

.sign-up {
  -webkit-transform: translate3d(-900px, 0, 0);
  transform: translate3d(-900px, 0, 0);
}

.cont.s--signup .sign-up {
  -webkit-transform: translate3d(0, 0, 0);
  transform: translate3d(0, 0, 0);
}

.icon-link {
  position: absolute;
  left: 5px;
  bottom: 5px;
  width: 32px;
}

.icon-link img {
  width: 100%;
  vertical-align: top;
}

.icon-link--twitter {
  left: auto;
  right: 5px;
}
</style>