<template>
    <div class="cart-container">
        <NavTop/>
        <div style="width: 100%; box-sizing: border-box; padding: 0 20px; margin: 20px auto;">
            <h2>购物车</h2>
            <el-table
                :data="cartList"
                style="width: 100%"
                @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55"></el-table-column>
                <el-table-column label="商品图片" width="120">
                    <template #default="scope">
                        <el-image :src="scope.row.img" style="width: 80px; height: 80px;"></el-image>
                    </template>
                </el-table-column>
                <el-table-column prop="name" label="商品名称"></el-table-column>
                <el-table-column label="单价" width="120">
                    <template #default="scope">
                        ￥{{ scope.row.onlineprice }}
                    </template>
                </el-table-column>
                <el-table-column label="数量" width="200">
                    <template #default="scope">
                        <el-input-number v-model="scope.row.quantity" :min="1" @change="updateQuantity(scope.row)"></el-input-number>
                    </template>
                </el-table-column>
                <el-table-column label="小计" width="120">
                    <template #default="scope">
                        ￥{{ scope.row.onlineprice * scope.row.quantity }}
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="120">
                    <template #default="scope">
                        <el-button type="danger" size="small" @click="handleDelete(scope.row.id)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div style="margin-top: 20px; display: flex; justify-content: flex-end; align-items: center; gap: 20px;">
                <span>已选商品：<strong>{{ selectedItems.length }}</strong> 件</span>
                <span style="font-size: 18px;">总价：<strong style="color: #e4393c; font-size: 24px;">￥{{ totalPrice }}</strong></span>
                <el-button type="primary" size="large" :disabled="selectedItems.length === 0" @click="handleCheckout">结算并生成订单</el-button>
            </div>
        </div>
    </div>
</template>

<script>
import NavTop from '../components/NavTop.vue'
import { useMyStore } from '../store/myStore'
import { ElMessage, ElMessageBox } from 'element-plus'

export default {
    components:{
        NavTop
    },
    data() {
        return {
            cartList: [],
            selectedItems: []
        }
    },
    computed: {
        totalPrice() {
            return this.selectedItems.reduce((sum, item) => sum + item.onlineprice * item.quantity, 0)
        }
    },
    mounted() {
        this.loadCart()
    },
    methods: {
        loadCart() {
            const store = useMyStore()
            this.cartList = store.cart
        },
        updateQuantity(row) {
            const store = useMyStore()
            store.updateCartQuantity(row.id, row.quantity)
        },
        handleSelectionChange(val) {
            this.selectedItems = val
        },
        handleDelete(id) {
            ElMessageBox.confirm('确定要删除该商品吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                const store = useMyStore()
                store.removeFromCart(id)
                this.loadCart()
                ElMessage.success('删除成功')
            }).catch(() => {})
        },
        handleCheckout() {
            if (this.selectedItems.length === 0) return

            const order = {
                id: 'ORD' + Date.now(),
                date: new Date().toLocaleString(),
                total: this.totalPrice,
                items: [...this.selectedItems],
                status: '待支付'
            }

            const store = useMyStore()
            store.addOrder(order)
            
            // Remove selected items from cart
            this.selectedItems.forEach(item => {
                store.removeFromCart(item.id)
            })

            ElMessage.success('订单生成成功，跳转支付')
            this.$router.push('/order')
        }
    }
}
</script>