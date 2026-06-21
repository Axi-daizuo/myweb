<template>
    <div class="detail-container">
        <NavTop/>
        <el-container style="width: 100%; box-sizing: border-box; padding: 0 20px; margin: 20px auto;">
            <el-aside width="500px">
                <el-image :src="product.bigImg" style="width: 100%; border-radius: 8px;"></el-image>
                <div class="more-images" style="margin-top: 10px; display: flex; gap: 10px;">
                    <el-image 
                        v-for="(img, idx) in moreImgs" 
                        :key="idx" 
                        :src="img" 
                        style="width: 100px; height: 100px; border-radius: 4px; cursor: pointer;"
                        @click="product.bigImg = img"
                    ></el-image>
                </div>
            </el-aside>
            <el-main>
                <h2 style="margin-top: 0;">{{ product.name }}</h2>
                <p style="color: #666;">{{ product.dis }}</p>
                <div class="price-section" style="background: #f5f5f5; padding: 15px; margin: 20px 0; border-radius: 8px;">
                    <span style="color: #999; text-decoration: line-through;">原价：￥{{ product.price }}</span>
                    <span style="color: #e4393c; font-size: 24px; font-weight: bold; margin-left: 20px;">现价：￥{{ product.onlineprice }}</span>
                </div>
                
                <div style="margin: 20px 0;">
                    <span>数量：</span>
                    <el-input-number v-model="quantity" :min="1" :max="99"></el-input-number>
                </div>

                <div style="margin-top: 30px;">
                    <el-button type="primary" size="large" @click="handleAddToCart">加入购物车</el-button>
                    <el-button type="danger" size="large" @click="handleBuyNow">立即购买</el-button>
                </div>
            </el-main>
        </el-container>

        <el-container style="width: 100%; box-sizing: border-box; padding: 0 20px; margin: 20px auto;">
            <el-main>
                <el-tabs type="border-card">
                    <el-tab-pane label="商品评价">
                        <div v-if="reviews.length > 0">
                            <div v-for="(review, index) in reviews" :key="index" style="border-bottom: 1px solid #eee; padding: 15px 0;">
                                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                                    <el-avatar size="small" src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png"></el-avatar>
                                    <span style="font-weight: bold;">{{ review.user }}</span>
                                    <el-rate v-model="review.rating" disabled show-score text-color="#ff9900" score-template="{value}"></el-rate>
                                </div>
                                <p style="margin: 0; color: #333;">{{ review.content }}</p>
                            </div>
                        </div>
                        <div v-else style="text-align: center; color: #999; padding: 30px;">
                            暂无评价
                        </div>
                        
                        <div style="margin-top: 30px;">
                            <h4>发表评价</h4>
                            <el-rate v-model="newReview.rating" style="margin-bottom: 10px;"></el-rate>
                            <el-input type="textarea" v-model="newReview.content" rows="3" placeholder="写下你的评价..."></el-input>
                            <el-button type="primary" style="margin-top: 10px;" @click="submitReview">提交评价</el-button>
                        </div>
                    </el-tab-pane>
                </el-tabs>
            </el-main>
        </el-container>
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
            product: {},
            quantity: 1,
            moreImgs: [],
            reviews: [
                { user: '匿名用户', rating: 5, content: '东西很不错，好评！' },
                { user: '买家123', rating: 4, content: '味道还可以，就是包装有点破损。' }
            ],
            newReview: {
                rating: 5,
                content: ''
            }
        }
    },
    mounted() {
        this.product = { ...this.$route.query }
        if (this.$route.query.moreImg) {
            this.moreImgs = Array.isArray(this.$route.query.moreImg) ? this.$route.query.moreImg : [this.$route.query.moreImg]
        }
    },
    methods: {
        handleAddToCart() {
            const store = useMyStore()
            store.addToCart(this.product, this.quantity)
            ElMessage.success('成功加入购物车')
        },
        handleBuyNow() {
            if (!sessionStorage.getItem('username')) {
                ElMessage.warning('请先登录')
                this.$router.push({ name: 'login', query: { redirect: this.$route.fullPath } })
                return
            }
            const order = {
                id: 'ORD' + Date.now(),
                date: new Date().toLocaleString(),
                total: this.product.onlineprice * this.quantity,
                items: [{ ...this.product, quantity: this.quantity }],
                status: '待支付'
            }
            const store = useMyStore()
            store.addOrder(order)
            ElMessage.success('订单已生成，跳转支付')
            this.$router.push('/order')
        },
        submitReview() {
            if (!this.newReview.content.trim()) {
                ElMessage.warning('评价内容不能为空')
                return
            }
            this.reviews.push({
                user: sessionStorage.getItem('username') || '匿名用户',
                rating: this.newReview.rating,
                content: this.newReview.content
            })
            this.newReview.content = ''
            this.newReview.rating = 5
            ElMessage.success('评价发表成功')
        }
    }
}
</script>