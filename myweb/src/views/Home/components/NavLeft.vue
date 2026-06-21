<template>
    <div class="nav-left">
         <el-menu
                default-active="2"
                class="el-menu-vertical-demo"
                @open="handleOpen"
                @close="handleClose"
                style="border-right: none;"
                active-text-color="#e4393c"
             >
                <el-sub-menu :index="(index+1).toString()" v-for="(item,index) in navlist" :key="index">
                    <template #title>
                        <el-icon><location /></el-icon>
                        <span style="font-size: 16px; font-weight: bold;">{{item.catagroy}}</span>
                    </template>
                        <el-menu-item :index="(index+1) + '-' + (i-1)" v-for="(item,i) in item.list" :key="i"
                        @click="clickHandle(item.cid)">{{item.name}}</el-menu-item>
                </el-sub-menu>
         </el-menu>
    </div>
</template>
<script>
import axios from 'axios'
export default {
    mounted(){
        axios.get('navlist.json').then( res => {
            this.navlist = res.data.navlist
        })
    },
    data() {
        return {
            navlist:[]
        }
    },
    methods:{
        clickHandle(val){
            this.$emit('handle',val)
        }
    }
}
</script>
<style scoped>
.nav-left {
    height: 100%;
    background-color: #fff;
}
.el-menu-item {
    font-size: 14px;
}
.el-menu-item:hover {
    background-color: #fef0f0 !important;
    color: #e4393c !important;
}
</style>