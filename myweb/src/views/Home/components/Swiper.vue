<template>
    <div class="swiper-container">
        <el-carousel height="400px" trigger="click" :interval="4000">
            <el-carousel-item v-for="(item,index) in list" :key="index">
                <el-image :src="item.img" fit="cover" style="width: 100%; height: 100%; border-radius: 8px;" />
            </el-carousel-item>
        </el-carousel>
    </div>
</template>
<script>
import axios from 'axios'
export default {
    mounted(){
        axios.get('swiperlist.json').then(res=>{
            this.list = res.data.swiperlist
        })
    },
    data() {
        return {
            list:[]
        }
    },
}
</script>
<style scoped>
.swiper-container {
    border-radius: 8px;
    overflow: hidden;
}
.el-carousel__item {
    border-radius: 8px;
}
</style>