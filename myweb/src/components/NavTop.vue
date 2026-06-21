<template>
    <div>
        <el-menu
            :default-active="activeIndex"
            class="el-menu-demo"
            mode="horizontal"
            @select="handleSelect"
         >
            <el-menu-item index="0">
                <img
                    style="width: 100px; height: 100%; object-fit: contain;"
                    src="../assets/image.png"
                    alt="Logo"
                />
                </el-menu-item>
            <el-menu-item index="1" @click="navTo('/')">首页</el-menu-item>
            <el-menu-item index="2" @click="navTo('/cart')">购物车</el-menu-item>
            <el-menu-item index="3" @click="navTo('/order')">订单</el-menu-item>
            <el-menu-item index="4" @click="navTo('/about')">关于</el-menu-item>
            <div style='flex-grow:1'></div>
            <el-menu-item index="5">{{name}},欢迎你</el-menu-item>
            <el-menu-item index="6" v-if="name === '游客'" @click="navTo('/login')">登录/注册</el-menu-item>
            <el-menu-item index="7" v-else @click="logout">退出</el-menu-item>
        </el-menu>
    </div>
</template>

<script>
import router from '@/router' //导入路由
export default {
    data(){
        return {
            activeIndex:'1',
            name:"游客"
        }
    },
    methods:{
        navTo(val){
            router.push(val) //路由跳转
        },
        logout() {
            sessionStorage.removeItem("username")
            this.name = "游客"
            if (this.$route.name === 'cart' || this.$route.name === 'order') {
                router.push('/login')
            }
        }
    },
    mounted(){
        if(sessionStorage.getItem("username")==null){
            this.name = "游客"
        }else{
            this.name = sessionStorage.getItem("username")
        }
    }
}
</script>