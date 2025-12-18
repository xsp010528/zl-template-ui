<!-- <template>
  <div class="app-container home">
  </div>
</template>

<script>

export default {
  data() {
    return {
      imageSrc: '',
      printObj: {
        id: "image",
        preview: true
      }
    }
  },
  mounted() {
  },
  methods: {
  }
}
</script>

<style scoped lang="scss">
</style> -->

<template>
  <div class="app-container home">
    <el-row :gutter="20">
      <el-col :span="24">
        <h2>欢迎使用 HLH Dataset 数据库</h2>
        <p>在这里可以快速访问常用功能或搜索数据。</p>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="search-area" style="margin-top:16px;">
      <el-col :span="12">
        <el-input
          v-model="keyword"
          placeholder="输入关键字搜索..."
          clearable
          @keyup.enter="onSearch"
        >
          <template #append>
            <el-button type="primary" @click="onSearch">搜索</el-button>
          </template>
        </el-input>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:24px;">
      <el-col :span="8">
        <el-card shadow="hover" class="quick-card" @click.native="go('/data/upload')" style="cursor:pointer;">
          <div slot="header"><i class="el-icon-upload"></i> 数据上传</div>
          <div>将本地数据文件上传到服务器。</div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover" class="quick-card" @click.native="go('/data/download')" style="cursor:pointer;">
          <div slot="header"><i class="el-icon-download"></i> 数据下载</div>
          <div>下载已有数据或生成报表。</div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  data() {
    return {
      keyword: ''
    };
  },
  methods: {
    onSearch() {
      // 示例：如果有后端搜索 API，可以在这里调用
      // this.$api.search({ q: this.keyword }).then(...)
      this.$message.info(`搜索关键词: ${this.keyword}`);
    },
    go(path) {
      this.$router.push(path);
    }
  }
};
</script>

<style scoped>
.home { padding: 16px; }
.quick-card { min-height: 100px; display:flex; flex-direction:column; justify-content:center; }
.search-area { margin-bottom: 8px; }
</style>