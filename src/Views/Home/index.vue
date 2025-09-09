<template>
  <div class="app-container">
    <Banner />

    <div class="template-container">
      <el-row :gutter="30">
        <el-col v-for="(template, index) in templates" :key="index" :span="8">
          <div
            class="template-card"
            :class="template.gradientClass"
            @click="goToDetail(template, index)"
          >
            <div v-if="template.tag" class="card-tag" :class="template.tag.toLowerCase()">
              {{ template.tag }}
            </div>
            <div class="card-content">
              <h3>{{ template.name }}</h3>
              <p>{{ template.description }}</p>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>

    <footer class="app-footer">
      <div class="footer-content">
        <div class="footer-links">
          <a href="#">关于我们</a>
          <a href="#">使用文档</a>
          <a href="#">常见问题</a>
          <a href="#">联系我们</a>
        </div>
        <div class="footer-copyright">
          <small>&copy; {{ new Date().getFullYear() }} copyright</small>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import Banner from './components/Banner.vue';
import { templates } from '@/config/index.js';

export default {
  name: 'App',
  components: { Banner },
  data() {
    return {
      templates: templates,
    };
  },
  created() {
    // 为每个模板添加随机渐变类
    this.templates = this.templates.map(template => ({
      ...template,
      gradientClass: this.getRandomGradient(),
    }));
  },
  methods: {
    goToDetail(template, _index) {
      // 保存实际的卡片渐变样式到localStorage
      localStorage.setItem('templateGradient', template.gradientClass);

      // 路由跳转到详情页
      this.$router.push(`/detail/${encodeURIComponent(template.name)}`);
    },
    getRandomGradient() {
      // 随机返回一个渐变样式类名
      const gradientCount = 8; // 渐变样式的总数量
      const randomIndex = Math.floor(Math.random() * gradientCount) + 1;
      return `gradient-${randomIndex}`;
    },
  },
};
</script>

<style>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.template-container {
  padding: 40px;
  flex: 1;
  max-width: 1200px;
  min-width: 1000px;
  margin: 0 auto;
}

.template-card {
  margin-bottom: 30px;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.template-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
}

.card-content {
  padding: 30px;
  text-align: center;
  color: #333;
  z-index: 2;
  position: relative;
}

.card-content h3 {
  font-size: 28px;
  margin-bottom: 15px;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
  color: #4a148c;
  background: linear-gradient(to right, #4a148c, #7b1fa2);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.card-content p {
  font-size: 18px;
  line-height: 1.5;
  opacity: 0.9;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.1);
  color: #5e35b1;
}

/* 渐变背景样式 - 低饱和度浅色系 */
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
.template-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 60%);
  transform: rotate(30deg);
}

/* 卡片标签样式 */
.card-tag {
  position: absolute;
  top: 10px;
  left: -30px;
  background-color: #ff4d4f;
  color: white;
  padding: 4px 0;
  width: 100px;
  font-size: 12px;
  font-weight: bold;
  transform: rotate(-45deg);
  z-index: 3;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.card-tag.hot {
  background-color: #ff4d4f;
}

.card-tag.new {
  background-color: #1890ff;
}

.app-footer {
  text-align: center;
  padding: 15px 0;
  background-color: #f5f7fa;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
  border-top: 1px solid #e0e0e0;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.footer-links {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
}

.footer-links a {
  color: #666;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s ease;
}

.footer-links a:hover {
  color: #4a148c;
}

.footer-copyright {
  color: #999;
  font-size: 16px;
}
</style>
