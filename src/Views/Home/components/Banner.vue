<template>
  <div class="banner-container">
    <canvas ref="canvas" class="banner-canvas"></canvas>
    <div class="banner-content">
      <h1 class="main-title">Li XiXi 站点</h1>
      <h2 class="sub-title">AI 不会取代前端，但会用 AI 的前端会取代不用 AI 的前端。</h2>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Banner',
  data() {
    return {
      bannerGradient: '',
    };
  },
  created() {
    // 在组件创建时初始化随机渐变背景
    this.bannerGradient = this.getRandomBannerGradient();
  },
  mounted() {
    this.initCanvas();
    window.addEventListener('resize', this.handleResize);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
    getRandomBannerGradient() {
      // 随机生成低饱和度的渐变背景
      const gradients = [
        'linear-gradient(135deg, #e6f7ff 0%, #b3e0ff 50%, #80ccff 100%)',
        'linear-gradient(135deg, #f0f7ff 0%, #d6e4ff 50%, #adc6ff 100%)',
        'linear-gradient(135deg, #f0fff0 0%, #ccffcc 50%, #99ff99 100%)',
        'linear-gradient(135deg, #fff0f5 0%, #ffd6e7 50%, #ffadce 100%)',
        'linear-gradient(135deg, #f5f0ff 0%, #e6d6ff 50%, #d6adff 100%)',
        'linear-gradient(135deg, #fffaf0 0%, #ffe6cc 50%, #ffd699 100%)',
        'linear-gradient(135deg, #f0f8ff 0%, #cce6ff 50%, #99d6ff 100%)',
        'linear-gradient(135deg, #f5fffa 0%, #d6ffe6 50%, #adffcc 100%)',
      ];

      const randomIndex = Math.floor(Math.random() * gradients.length);
      return gradients[randomIndex];
    },
    handleResize() {
      this.initCanvas();
    },
    initCanvas() {
      const canvas = this.$refs.canvas;
      const ctx = canvas.getContext('2d');
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;

      // 动画实现代码
      class Circle {
        constructor(x, y) {
          this.x = x;
          this.y = y;
          // 减小圆点大小
          this.r = Math.random() * 5 + 2;
          this._mx = Math.random();
          this._my = Math.random();
          // 调整颜色更淡雅
          this.color = `hsla(${Math.random() * 60 + 200}, 80%, 60%, 0.6)`;
        }

        drawCircle(ctx) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.r, 0, 360);
          ctx.closePath();
          ctx.fillStyle = this.color;
          ctx.fill();
        }

        drawLine(ctx, _circle) {
          let dx = this.x - _circle.x;
          let dy = this.y - _circle.y;
          let d = Math.sqrt(dx * dx + dy * dy);
          if (d < 150) {
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(_circle.x, _circle.y);
            ctx.closePath();
            ctx.strokeStyle = `rgba(100, 149, 237, ${1 - d / 180})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        move(w, h) {
          this._mx = this.x < w && this.x > 0 ? this._mx : -this._mx;
          this._my = this.y < h && this.y > 0 ? this._my : -this._my;
          this.x += this._mx / 2;
          this.y += this._my / 2;
        }
      }

      // 鼠标交互圆点类
      class CurrentCircle extends Circle {
        constructor(x, y) {
          super(x, y);
        }

        drawCircle(ctx) {
          ctx.beginPath();
          this.r = 8;
          ctx.arc(this.x, this.y, this.r, 0, 360);
          ctx.closePath();
          ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
          ctx.fill();
        }
      }

      let circles = [];
      // 增加圆点数量，提升视觉效果
      for (let i = 0; i < 90; i++) {
        circles.push(new Circle(Math.random() * canvas.width, Math.random() * canvas.height));
      }

      // 创建鼠标交互圆点
      let currentCircle = new CurrentCircle(0, 0);

      // 添加鼠标移动事件监听
      canvas.addEventListener('mousemove', e => {
        // 获取鼠标在canvas中的位置
        const rect = canvas.getBoundingClientRect();
        currentCircle.x = e.clientX - rect.left;
        currentCircle.y = e.clientY - rect.top;
      });

      // 鼠标离开canvas时，隐藏交互圆点
      canvas.addEventListener('mouseout', () => {
        currentCircle.x = null;
        currentCircle.y = null;
      });

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 绘制所有普通圆点及其连线
        for (let i = 0; i < circles.length; i++) {
          circles[i].move(canvas.width, canvas.height);
          circles[i].drawCircle(ctx);
          for (let j = i + 1; j < circles.length; j++) {
            circles[i].drawLine(ctx, circles[j]);
          }
        }

        // 如果鼠标在canvas内，绘制鼠标交互圆点及其与其他圆点的连线
        if (currentCircle.x) {
          currentCircle.drawCircle(ctx);
          for (let k = 0; k < circles.length; k++) {
            currentCircle.drawLine(ctx, circles[k]);
          }
        }

        requestAnimationFrame(animate);
      };
      animate();
    },
  },
};
</script>

<style scoped>
.banner-container {
  position: relative;
  width: 100%;
  height: 300px;
  overflow: hidden;
  box-shadow:
    0 6px 15px rgba(0, 0, 0, 0.15),
    0 1px 3px rgba(0, 0, 0, 0.08);
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
}

.banner-canvas {
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 1;
  background: v-bind('bannerGradient');
}

.banner-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
  text-align: center;
  color: #111;
  text-shadow: 0 2px 4px rgba(255, 255, 255, 1);
}
.main-title {
  font-size: 48px;
  margin-bottom: 16px;
  font-weight: bold;
  background: linear-gradient(to right, #001a33, #004080);
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: none;
  filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.3));
}
.sub-title {
  font-size: 24px;
  color: #000;
  font-weight: 600;
  text-shadow: 0 1px 3px rgba(255, 255, 255, 1);
}
</style>
