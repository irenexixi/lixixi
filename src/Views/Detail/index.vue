<template>
  <div class="detail-container">
    <div class="detail-header" :class="[gradientClass, { 'sticky': isSticky }]">
      <div class="header-content">
        <div class="title-row">
          <div class="back-button" @click="goBack">
            <el-icon :size="20"><arrow-left /></el-icon>
          </div>
          <h1>{{ templateInfo.name }}</h1>
        </div>
        <div class="header-decoration"></div>
      </div>
    </div>

    <div class="detail-content">
      <div class="markdown-body" v-html="markdownHtml"></div>

      <div class="action-buttons">
        <a
          v-if="templateInfo.gitRepo"
          :href="templateInfo.gitRepo"
          target="_blank"
          class="action-button git-button"
        >
          <i class="el-icon-link"></i> 查看源码
        </a>
        <a
          v-if="templateInfo.demoUrl"
          :href="templateInfo.demoUrl"
          target="_blank"
          class="action-button demo-button"
        >
          <i class="el-icon-view"></i> 查看演示
        </a>
      </div>
    </div>
  </div>
</template>

<script>
import { loadMarkdown } from '@/utils/markdown';
import { ArrowLeft } from '@element-plus/icons-vue';
import { findTemplateByName } from '@/config/index.js';
import '@/assets/github-markdown.css';

export default {
  name: 'DetailView',
  components: {
    ArrowLeft,
  },
  data() {
    return {
      templateInfo: {},
      markdownHtml: '',
      gradientClass: '',
      isSticky: false,
      headerOffsetTop: 0,
    };
  },
  created() {
    // 从路由参数获取模板名称
    const templateName = this.$route.params.name;
    this.loadTemplateInfo(templateName);
    // 从localStorage获取渐变背景类
    this.getGradientFromStorage();
  },
  mounted() {
    // 添加滚动监听器
    window.addEventListener('scroll', this.handleScroll);
    // 记录头部初始位置
    this.$nextTick(() => {
      const header = this.$el.querySelector('.detail-header');
      if (header) {
        this.headerOffsetTop = header.offsetTop;
      }
    });
  },
  beforeUnmount() {
    // 移除滚动监听器
    window.removeEventListener('scroll', this.handleScroll);
  },
  methods: {
    loadTemplateInfo(templateName) {
      // 使用findTemplateByName函数查找模板信息
      this.templateInfo = findTemplateByName(decodeURIComponent(templateName)) || {};

      if (this.templateInfo.markdown) {
        this.loadMarkdownContent(this.templateInfo.markdown);
      }
    },
    async loadMarkdownContent(markdownFile) {
      try {
        this.markdownHtml = await loadMarkdown(markdownFile);
      } catch (error) {
        console.error('Error loading markdown:', error);
        this.markdownHtml = '<p>无法加载内容</p>';
      }
    },
    goBack() {
      this.$router.push('/');
    },
    getGradientFromStorage() {
      // 从localStorage获取渐变背景类
      const savedGradient = localStorage.getItem('templateGradient');
      if (savedGradient) {
        this.gradientClass = savedGradient;
      } else {
        // 如果没有保存的渐变背景类，则随机选择一个
        const gradientCount = 8; // 渐变样式的总数量
        const randomIndex = Math.floor(Math.random() * gradientCount) + 1;
        this.gradientClass = `gradient-${randomIndex}`;
      }
    },
    handleScroll() {
      // 根据滚动位置和头部初始位置判断是否需要吸顶
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      this.isSticky = scrollTop >= this.headerOffsetTop;
    },
  },
};
</script>

<style scoped>
.detail-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.detail-header {
  margin-bottom: 30px;
  position: relative;
  border-radius: 12px;
  padding: 40px 30px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.detail-header.sticky {
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 40px);
  max-width: 1160px;
  margin-bottom: 0;
  border-radius: 0 0 12px 12px;
  padding: 8px 30px;
  z-index: 999;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.detail-header.sticky .title-row h1 {
  font-size: 20px;
}

.detail-header.sticky + .detail-content {
  margin-top: 60px;
}

.header-content {
  position: relative;
  z-index: 2;
}

.title-row h1 {
  font-size: 36px;
  margin: 0;
  color: #4a148c;
  background: linear-gradient(to right, #4a148c, #7b1fa2);
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  flex: 1;
}

.header-decoration {
  position: absolute;
  top: -100px;
  right: -100px;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 70%);
  z-index: 1;
}

/* 渐变背景样式 - 从Home页面复制 */
.gradient-1 {
  background: linear-gradient(135deg, #e6f7ff 0%, #b3e0ff 100%);
}

.gradient-2 {
  background: linear-gradient(135deg, #f0f7ff 0%, #d6e4ff 100%);
}

.gradient-3 {
  background: linear-gradient(135deg, #f0fff0 0%, #ccffcc 100%);
}

.gradient-4 {
  background: linear-gradient(135deg, #fff0f5 0%, #ffd6e7 100%);
}

.gradient-5 {
  background: linear-gradient(135deg, #f5f0ff 0%, #e6d6ff 100%);
}

.gradient-6 {
  background: linear-gradient(135deg, #fffaf0 0%, #ffe6cc 100%);
}

.gradient-7 {
  background: linear-gradient(135deg, #f0f8ff 0%, #cce6ff 100%);
}

.gradient-8 {
  background: linear-gradient(135deg, #f5fffa 0%, #d6ffe6 100%);
}

/* 添加伪元素装饰 */
.detail-header::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 60%);
  transform: rotate(30deg);
}

.title-row {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.back-button {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  width: 36px;
  height: 36px;
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  margin-right: 15px;
  transition: all 0.3s;
  position: relative;
  z-index: 3;
  backdrop-filter: blur(5px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.back-button:hover {
  background-color: rgba(255, 255, 255, 0.8);
  transform: translateX(-3px);
}

.detail-content {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-top: 20px;
  padding-bottom: 120px;
}

/* 使用GitHub风格的Markdown，移除自定义Markdown样式 */
.markdown-body {
  padding: 10px;
}

.action-buttons {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 16px;
  justify-content: center;
  padding: 20px;
  background: linear-gradient(
    to top,
    rgba(255, 255, 255, 0.2) 0%,
    rgba(255, 255, 255, 0.1) 70%,
    rgba(255, 255, 255, 0) 100%
  );
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.action-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.action-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.git-button {
  background-color: #24292e;
  color: white;
}

.git-button:hover {
  background-color: #1b1f23;
}

.demo-button {
  background-color: #1890ff;
  color: white;
}

.demo-button:hover {
  background-color: #0c7ad9;
}
</style>
