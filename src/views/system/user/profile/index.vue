<template>
  <div class="app-container">
    <el-row :gutter="20">
      <el-col :span="6" :xs="24">
        <el-card class="box-card">
          <template v-slot:header>
            <div class="clearfix">
              <span>个人信息</span>
            </div>
          </template>
          <div>
            <ul class="list-group">
              <li class="list-group-item">
                <svg-icon icon-class="user"/>
                用户编码:
                <div class="pull-right">{{ userStore.code }}</div>
              </li>
              <li class="list-group-item">
                <svg-icon icon-class="user"/>
                用户姓名:
                <div class="pull-right">{{ userStore.name }}</div>
              </li>
            </ul>
          </div>
        </el-card>
      </el-col>
      <el-col :span="18" :xs="24">
        <el-card>
          <template v-slot:header>
            <div class="clearfix">
              <span>修改密码</span>
            </div>
          </template>
          <el-form ref="userPasswordFormRef" :model="userPasswordForm" :rules="userPasswordRules"
                   label-width="80px">
            <el-form-item label="旧密码" prop="oldPassword">
              <el-input v-model="userPasswordForm.oldPassword" placeholder="请输入旧密码" type="password"
                        show-password/>
            </el-form-item>
            <el-form-item label="新密码" prop="newPassword">
              <el-input v-model="userPasswordForm.newPassword" placeholder="请输入新密码" type="password"
                        show-password/>
            </el-form-item>
            <el-form-item label="确认密码" prop="confirmPassword">
              <el-input v-model="userPasswordForm.confirmPassword" placeholder="请确认密码" type="password"
                        show-password/>
            </el-form-item>
          </el-form>
          <el-button type="primary" size="mini" @click="handleUpdateUserPassword"
                     style="display: block; margin: 0 auto">保存
          </el-button>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import useUserStore from '@/store/modules/user'
import {patchUserPassword} from "@/api/system/user";

export default {
  data() {
    // 对比两次密码是否一致
    const equalTwoPassword = (rule, value, callback) => {
      if (this.userPasswordForm.newPassword !== value) {
        callback(new Error("两次输入的密码不一致"));
      } else {
        callback();
      }
    }
    return {
      userStore: useUserStore(),
      // 更新用户密码表单
      userPasswordForm: {
        id: undefined,
        oldPassword: undefined,
        newPassword: undefined,
        confirmPassword: undefined
      },
      // 更新用户密码校验
      userPasswordRules: {
        oldPassword: [
          {
            required: true,
            message: "旧密码不能为空",
            trigger: "blur"
          }
        ],
        newPassword: [
          {
            required: true,
            message: "新密码不能为空",
            trigger: "blur"
          },
          {
            min: 6,
            max: 20,
            message: "长度在 6 到 20 个字符",
            trigger: "blur"
          }
        ],
        confirmPassword: [
          {
            required: true,
            message: "确认密码不能为空",
            trigger: "blur"
          },
          {
            required: true,
            validator: equalTwoPassword,
            trigger: "blur"
          }
        ]
      }
    }
  },
  mounted() {
  },
  methods: {
    // 处理更新用户密码
    handleUpdateUserPassword() {
      patchUserPassword({
        id: this.userStore.id,
        oldPassword: this.userPasswordForm.oldPassword,
        password: this.userPasswordForm.newPassword
      }).then(response => {
        this.$modal.msgSuccess("修改用户密码成功");
        this.resetUserPasswordForm();
      })
    },

    resetUserPasswordForm(){
      this.userPasswordForm = {
          id: undefined,
          oldPassword: undefined,
          newPassword: undefined,
          confirmPassword: undefined
      }
      this.resetForm('userPasswordFormRef');
    }
  }
}
</script>
