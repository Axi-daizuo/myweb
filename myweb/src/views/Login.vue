<template>
    <div class="login-container">
        <el-card class="box-card" style="width: 400px; margin: 100px auto;">
            <template #header>
                <div class="card-header">
                    <span>{{ isLogin ? '登录' : '注册' }}</span>
                </div>
            </template>
            <el-form
                    ref="ruleFormRef"
                    :model="ruleForm"
                    :rules="rules"
                    label-width="80px"
                    >
                    <el-form-item label="用户名" prop="name">
                    <el-input v-model="ruleForm.name" />  
                    </el-form-item>
                    <el-form-item label="密码" prop="password">
                    <el-input type="password" v-model="ruleForm.password" />  
                    </el-form-item>
                    <el-form-item v-if="!isLogin" label="确认密码" prop="checkPass">
                    <el-input type="password" v-model="ruleForm.checkPass" />  
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="submitForm()">
                            {{ isLogin ? '登录' : '注册' }}
                        </el-button>
                        <el-button @click="isLogin = !isLogin; resetForm()">
                            去{{ isLogin ? '注册' : '登录' }}
                        </el-button>
                    </el-form-item>
            </el-form>
        </el-card>
    </div>
</template>
<script>
import router from '@/router'
import axios from 'axios'
import { ElMessage } from 'element-plus'

export default {
  data() {
    const validatePass2 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请再次输入密码'))
      } else if (value !== this.ruleForm.password) {
        callback(new Error('两次输入密码不一致!'))
      } else {
        callback()
      }
    }
    return {
      isLogin: true,
      ruleForm: {
        name:'',
        password:"",
        checkPass: ""
      },
      rules: {
        name: [
          { required: true, message: '请输入用户名', trigger: 'blur' },
          { min: 3, max: 10, message: '长度必须是3-10', trigger: 'blur' },
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, max: 20, message: '至少输入6位数', trigger: 'blur' },
        ],
        checkPass: [
          { validator: validatePass2, trigger: 'blur' }
        ]
      },
      userlist:[]  //用来存放后台的用户数据   
    }
  },
  methods: {
    submitForm() {
      this.$refs.ruleFormRef.validate((valid) => {
        if (valid) {
            if (this.isLogin) {
                // 登录
                let localUsers = JSON.parse(localStorage.getItem('local_users') || '[]')
                let allUsers = [...this.userlist, ...localUsers]
                let flag = allUsers.some(v => v.name == this.ruleForm.name && v.password == this.ruleForm.password)
                if(!flag){
                    ElMessage.error("请输入正确的用户名或密码")
                }else{
                    ElMessage.success("登录成功")
                    sessionStorage.setItem('username',this.ruleForm.name)//把用户名存入到本地的session中
                    router.push(this.$route.query.redirect || '/')
                }
            } else {
                // 注册
                let localUsers = JSON.parse(localStorage.getItem('local_users') || '[]')
                let allUsers = [...this.userlist, ...localUsers]
                let flag = allUsers.some(v => v.name == this.ruleForm.name)
                if (flag) {
                    ElMessage.error("用户名已存在")
                } else {
                    localUsers.push({ name: this.ruleForm.name, password: this.ruleForm.password })
                    localStorage.setItem('local_users', JSON.stringify(localUsers))
                    ElMessage.success("注册成功，请登录")
                    this.isLogin = true
                    this.resetForm()
                }
            }
        } else {
          console.log('error submit!')
        }
      })
    },
    resetForm() {
      if (!this.$refs.ruleFormRef) return
      this.$refs.ruleFormRef.resetFields()
    }
  },
  mounted(){
    axios.get('/users.json').then(res=>{
        this.userlist = res.data.userlist
    })
  }
}
</script>