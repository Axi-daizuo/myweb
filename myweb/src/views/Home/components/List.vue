<template>
   <div class="goods-list-container">
    <el-row :gutter="20">
      <el-col :span="6" v-for="(item,index) in list" :key="index" style="margin-bottom: 20px;">
        <el-card class="goods-card" shadow="hover" :body-style="{ padding: '0px' }">
          <div class="img-wrapper" @click="routeClick(item.id)">
            <el-image class="goods-img" :src="item.img" fit="cover" lazy />
          </div>
          <div class="goods-info">
            <h3 class="goods-title" @click="routeClick(item.id)">{{ item.name }}</h3>
            <div class="goods-price-row">
              <span class="price">￥{{ item.onlineprice }}</span>
              <span class="old-price">￥{{ item.price }}</span>
            </div>
            <div class="goods-actions">
              <el-button type="primary" plain size="small" :icon="ShoppingCart" @click="addCart(item.id)">加入购物车</el-button>
              <el-button type="danger" size="small" @click="buy(item.id)">立即购买</el-button>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
<script>
import { ShoppingCart } from '@element-plus/icons-vue'
import { useMyStore } from '../../../store/myStore'
import { ElMessage } from 'element-plus'
import { markRaw } from 'vue'

export default {
    props:['list'],
    data() {
        return {
            data:[],
            ShoppingCart: markRaw(ShoppingCart)
        }
    },
    methods:{
        routeClick(val){
            this.data = this.list.find(v=>v.id==val)
            this.$router.push({path:"/detail",query:this.data})
        },
        addCart(val){
            this.data = this.list.find(v=>v.id==val)
            const store = useMyStore()
            store.addToCart(this.data, 1)
            ElMessage.success('成功加入购物车')
        },
        buy(val){
            if (!sessionStorage.getItem('username')) {
                ElMessage.warning('请先登录')
                this.$router.push({ name: 'login' })
                return
            }
            this.data = this.list.find(v=>v.id==val)
            const order = {
                id: 'ORD' + Date.now(),
                date: new Date().toLocaleString(),
                total: this.data.onlineprice * 1,
                items: [{ ...this.data, quantity: 1 }],
                status: '待支付'
            }
            const store = useMyStore()
            store.addOrder(order)
            ElMessage.success('订单已生成，跳转支付')
            this.$router.push('/order')
        }
    }
}
</script>
<style scoped>
.goods-list-container {
  padding: 10px 0;
}
.goods-card {
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
}
.goods-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.1);
}
.img-wrapper {
  width: 100%;
  height: 200px;
  overflow: hidden;
  cursor: pointer;
}
.goods-img {
  width: 100%;
  height: 100%;
  transition: transform 0.3s ease;
}
.goods-card:hover .goods-img {
  transform: scale(1.05);
}
.goods-info {
  padding: 15px;
}
.goods-title {
  margin: 0 0 10px;
  font-size: 16px;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
}
.goods-title:hover {
  color: #e4393c;
}
.goods-price-row {
  margin-bottom: 15px;
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.price {
  color: #e4393c;
  font-size: 20px;
  font-weight: bold;
}
.old-price {
  color: #999;
  font-size: 14px;
  text-decoration: line-through;
}
.goods-actions {
  display: flex;
  justify-content: space-between;
}
.goods-actions .el-button {
  flex: 1;
  padding: 8px 0;
}
</style>