<template>
    <div class="order-container">
        <NavTop/>
        <div style="width: 100%; box-sizing: border-box; padding: 0 20px; margin: 20px auto;">
            <h2>我的订单</h2>
            <div v-if="orders.length === 0" style="text-align: center; color: #999; padding: 50px;">
                暂无订单
            </div>
            <div v-else>
                <el-card v-for="order in orders" :key="order.id" style="margin-bottom: 20px;">
                    <template #header>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span>订单号：{{ order.id }}</span>
                            <span style="color: #999; font-size: 14px;">下单时间：{{ order.date }}</span>
                        </div>
                    </template>
                    <el-table :data="order.items" style="width: 100%">
                        <el-table-column label="商品图片" width="120">
                            <template #default="scope">
                                <el-image :src="scope.row.img" style="width: 60px; height: 60px;"></el-image>
                            </template>
                        </el-table-column>
                        <el-table-column prop="name" label="商品名称"></el-table-column>
                        <el-table-column label="单价" width="120">
                            <template #default="scope">
                                ￥{{ scope.row.onlineprice }}
                            </template>
                        </el-table-column>
                        <el-table-column prop="quantity" label="数量" width="120"></el-table-column>
                        <el-table-column label="小计" width="120">
                            <template #default="scope">
                                ￥{{ scope.row.onlineprice * scope.row.quantity }}
                            </template>
                        </el-table-column>
                    </el-table>
                    <div style="margin-top: 15px; display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 16px;">
                            状态：<el-tag :type="order.status === '已支付' ? 'success' : 'warning'">{{ order.status }}</el-tag>
                        </span>
                        <div>
                            <span style="font-size: 18px; margin-right: 20px;">
                                订单总价：<strong style="color: #e4393c; font-size: 24px;">￥{{ order.total }}</strong>
                            </span>
                            <el-button 
                                v-if="order.status === '待支付'" 
                                type="primary" 
                                @click="handlePay(order)">
                                模拟支付
                            </el-button>
                        </div>
                    </div>
                </el-card>
            </div>
        </div>
    </div>
</template>

<script>
import NavTop from '../components/NavTop.vue'
import { useMyStore } from '../store/myStore'
import { ElMessage } from 'element-plus'

export default {
    components:{
        NavTop
    },
    data() {
        return {
            orders: []
        }
    },
    mounted() {
        this.loadOrders()
    },
    methods: {
        loadOrders() {
            const store = useMyStore()
            this.orders = store.orders.reverse()
        },
        handlePay(order) {
            order.status = '已支付'
            const store = useMyStore()
            localStorage.setItem('orders', JSON.stringify(store.orders))
            ElMessage.success(`订单 ${order.id} 支付成功！`)
        }
    }
}
</script>