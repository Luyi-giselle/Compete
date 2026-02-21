<template>
  <div id="app">
    <SidePanel v-if="$store.getters.isLoggedIn && $route.name !== 'UserLogin'"  class="aside" />
    <div class="box">
      <router-view></router-view>
    </div>
  </div>
</template>

<script>
import SidePanel from './components/SidePanel.vue';
export default {
  name: 'App',
  components: {
    SidePanel
  },
  methods: {
    changePath(url) {
      if (url == "UserLogin") {
        if (this.$route.path !== "/UserLogin" && this.$router.path !== "/") {
          this.$router.push({
            name: url,
          });
        }
      } else if (this.$route.path !== `/${url}`) {
        this.$router.push({
          name: url,
        });
      }
    },
  },
  // mounted() {
  //   this.$bus.$on("change", this.changePath);
  //   console.log(this.$store.state.admin);
  // }
};
</script>

<style>
.aside {
  width: 16.05%;
  float: left;
  margin-right: 30px;
}

</style>
