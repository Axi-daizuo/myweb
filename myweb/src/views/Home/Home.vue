<template>
    <div class="home-wrapper">
        <NavTop/>
        <div class="main-content">
            <el-container class="container-box">
                <el-aside width="240px" class="aside-nav">
                    <NavLeft @handle="dadHandle"/>
                </el-aside>
                <el-container class="right-content">
                    <el-header class="swiper-header">
                        <Swiper/>
                    </el-header>
                    <el-main class="goods-main">
                        <List :list="list1"/>
                    </el-main>
                </el-container>
            </el-container>
        </div>
    </div>
</template>
<script>
import NavTop from '../../components/NavTop.vue'
import List from './components/List.vue'
import NavLeft from './components/NavLeft.vue'
import Swiper from './components/Swiper.vue'
import axios from 'axios'
export default {
    components:{
        NavTop,
        List,
        NavLeft,
        Swiper
    },
    mounted(){
        axios.get('goodslist.json').then(res=>{
            this.list=res.data.goodslist
            this.list1 = this.list
        })
    },
    data() {
        return {
            list:[],
            list1:[]
        }
    },
    methods:{
        dadHandle(val){
            this.list1 = this.list.filter(v=>v.cid==val)
        }
    }
}
</script>
<style>
.home-wrapper {
    background-color: #f5f7fa;
    min-height: 100vh;
}
.main-content {
    width: 100%;
    box-sizing: border-box;
    padding: 0 20px;
    margin: 20px auto;
}
.container-box {
    gap: 20px;
}
.aside-nav {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
    overflow: hidden;
    height: fit-content;
}
.right-content {
    background: transparent;
    display: flex;
    flex-direction: column;
    gap: 20px;
}
.swiper-header {
    --el-header-padding: 0 !important;
    --el-header-height: auto !important;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
}
.goods-main {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
    padding: 20px !important;
}
</style>