<template>
  <div class="about-container">
    <el-card class="box-card" style="width: 600px; margin: 100px auto; text-align: center;">
      <template #header>
        <div class="card-header">
          <h2>关于我们</h2>
        </div>
      </template>
      <div class="info">
        <p><strong>网站信息：</strong> 这是一个提供优质美食和饮品的在线售卖平台。</p>
        <p><strong>个人信息：</strong> 廖敏芝大王在线售卖</p>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'About'
}
</script>

<style scoped>
.info p {
  font-size: 18px;
  line-height: 2;
}
</style>
