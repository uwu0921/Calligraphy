class BrushAnimation {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        
        // 設置 Canvas 分辨率
        this.canvas.width = this.canvas.offsetWidth * window.devicePixelRatio;
        this.canvas.height = this.canvas.offsetHeight * window.devicePixelRatio;
        this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
        
        // 動畫參數
        this.characters = ['書', '法', '寫', '筆', '墨', '成', '電'];
        this.currentChar = 0;
        this.isAnimating = false;
        this.strokes = [];
        
        // 綁定事件
        this.canvas.addEventListener('click', () => this.startAnimation());
        window.addEventListener('resize', () => this.resizeCanvas());
        
        // 初始化動畫
        this.startAnimation();
    }
    
    resizeCanvas() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }
    
    // 定義筆畫數據（詳細的毛筆筆畫路徑）
    getStrokes(character) {
        // 詳細的毛筆筆畫數據，使用相對坐標，多個段落組成流暢的筆畫
        const strokesMap = {
            '書': [
                // 豎 - 左邊
                [{x: 35, y: 15}, {x: 35, y: 90}],
                // 橫折 - 上面橫 + 右邊豎
                [{x: 35, y: 20}, {x: 65, y: 20}],
                [{x: 65, y: 20}, {x: 65, y: 90}],
                // 橫 - 中間第一條
                [{x: 38, y: 38}, {x: 62, y: 38}],
                // 橫 - 中間第二條
                [{x: 38, y: 55}, {x: 62, y: 55}],
                // 橫 - 中間第三條
                [{x: 38, y: 72}, {x: 62, y: 72}],
                // 下面橫
                [{x: 35, y: 88}, {x: 65, y: 88}]
            ],
            '法': [
                // 豎 - 左邊
                [{x: 30, y: 15}, {x: 30, y: 90}],
                // 橫折鉤 - 上面
                [{x: 30, y: 22}, {x: 70, y: 22}],
                [{x: 70, y: 22}, {x: 70, y: 90}],
                // 橫 - 中間
                [{x: 35, y: 45}, {x: 65, y: 45}],
                // 撇
                [{x: 35, y: 65}, {x: 20, y: 75}],
                // 捺
                [{x: 55, y: 65}, {x: 70, y: 80}],
                // 下面橫
                [{x: 30, y: 88}, {x: 70, y: 88}]
            ],
            '寫': [
                // 豎 - 中心
                [{x: 50, y: 15}, {x: 50, y: 90}],
                // 橫 - 上面
                [{x: 35, y: 28}, {x: 65, y: 28}],
                // 橫 - 中間第一條
                [{x: 35, y: 45}, {x: 65, y: 45}],
                // 橫 - 中間第二條
                [{x: 35, y: 60}, {x: 65, y: 60}],
                // 撇 - 左邊
                [{x: 35, y: 35}, {x: 20, y: 50}],
                // 捺 - 右邊
                [{x: 65, y: 35}, {x: 80, y: 50}],
                // 下面橫
                [{x: 35, y: 85}, {x: 65, y: 85}]
            ],
            '筆': [
                // 豎 - 上面竹部分
                [{x: 40, y: 15}, {x: 40, y: 35}],
                // 橫 - 竹的上橫
                [{x: 30, y: 20}, {x: 50, y: 20}],
                // 橫 - 竹的下橫
                [{x: 30, y: 30}, {x: 50, y: 30}],
                // 豎折 - 左邊下來
                [{x: 30, y: 30}, {x: 30, y: 55}],
                [{x: 30, y: 55}, {x: 55, y: 55}],
                // 右邊豎
                [{x: 55, y: 35}, {x: 55, y: 80}],
                // 撇 - 左下角
                [{x: 30, y: 55}, {x: 15, y: 80}],
                // 捺 - 右下角
                [{x: 55, y: 80}, {x: 70, y: 90}]
            ],
            '墨': [
                // 豎 - 左邊
                [{x: 30, y: 15}, {x: 30, y: 90}],
                // 橫 - 上面
                [{x: 30, y: 20}, {x: 70, y: 20}],
                // 豎 - 右邊
                [{x: 70, y: 20}, {x: 70, y: 90}],
                // 橫 - 下面
                [{x: 30, y: 88}, {x: 70, y: 88}],
                // 內部橫 - 第一條
                [{x: 35, y: 35}, {x: 65, y: 35}],
                // 內部橫 - 第二條
                [{x: 35, y: 50}, {x: 65, y: 50}],
                // 內部橫 - 第三條
                [{x: 35, y: 65}, {x: 65, y: 65}],
                // 內部豎
                [{x: 50, y: 30}, {x: 50, y: 75}]
            ],
            '成': [
                // 豎 - 左邊
                [{x: 32, y: 15}, {x: 32, y: 90}],
                // 橫折 - 上面橫 + 右邊豎
                [{x: 32, y: 20}, {x: 68, y: 20}],
                [{x: 68, y: 20}, {x: 68, y: 90}],
                // 橫 - 中間上面
                [{x: 38, y: 38}, {x: 62, y: 38}],
                // 橫 - 中間下面
                [{x: 38, y: 58}, {x: 62, y: 58}],
                // 下面橫
                [{x: 32, y: 88}, {x: 68, y: 88}]
            ],
            '電': [
                // 豎 - 左邊
                [{x: 30, y: 15}, {x: 30, y: 90}],
                // 橫 - 上面
                [{x: 30, y: 20}, {x: 70, y: 20}],
                // 豎 - 右邊
                [{x: 70, y: 20}, {x: 70, y: 90}],
                // 橫 - 下面
                [{x: 30, y: 88}, {x: 70, y: 88}],
                // 內部橫 - 第一條
                [{x: 35, y: 35}, {x: 65, y: 35}],
                // 內部橫 - 第二條
                [{x: 35, y: 50}, {x: 65, y: 50}],
                // 內部橫 - 第三條
                [{x: 35, y: 65}, {x: 65, y: 65}],
                // 內部豎 - 左邊
                [{x: 40, y: 25}, {x: 40, y: 80}],
                // 內部豎 - 中間
                [{x: 50, y: 25}, {x: 50, y: 80}],
                // 內部豎 - 右邊
                [{x: 60, y: 25}, {x: 60, y: 80}]
            ]
        };
        
        return strokesMap[character] || [];
    }
    
    // 繪製單個筆畫
    drawStroke(fromX, fromY, toX, toY, progress) {
        const startX = fromX;
        const startY = fromY;
        const endX = fromX + (toX - fromX) * progress;
        const endY = fromY + (toY - fromY) * progress;
        
        // 創建毛筆效果
        this.ctx.lineWidth = 3;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        
        // 漸變顏色效果
        const gradient = this.ctx.createLinearGradient(startX, startY, endX, endY);
        gradient.addColorStop(0, 'rgba(100, 255, 218, 0.3)');
        gradient.addColorStop(0.5, 'rgba(100, 255, 218, 0.8)');
        gradient.addColorStop(1, 'rgba(100, 255, 218, 1)');
        
        this.ctx.strokeStyle = gradient;
        this.ctx.globalCompositeOperation = 'lighter';
        
        this.ctx.beginPath();
        this.ctx.moveTo(startX, startY);
        this.ctx.lineTo(endX, endY);
        this.ctx.stroke();
        
        // 添加毛筆紋理
        this.ctx.globalCompositeOperation = 'source-over';
        this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.lineWidth = 2.5;
        this.ctx.beginPath();
        this.ctx.moveTo(startX, startY);
        this.ctx.lineTo(endX, endY);
        this.ctx.stroke();
    }
    
    // 動畫繪製函數
    animate() {
        if (!this.isAnimating) return;
        
        // 清空 Canvas 並保留軌跡
        this.ctx.fillStyle = 'rgba(20, 20, 40, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        let allComplete = true;
        
        // 遍歷所有字符和筆畫
        for (let charIdx = 0; charIdx < this.characters.length; charIdx++) {
            const character = this.characters[charIdx];
            const strokes = this.getStrokes(character);
            
            // 計算字符位置
            const spacing = 70;
            const startX = 50 + charIdx * spacing;
            const startY = 80;
            
            // 獲取這個字符的動畫進度（每個字延遲更久，動畫速度更慢）
            const charProgress = (this.animationTime - charIdx * 500) / 600;
            
            if (charProgress < 0) {
                continue; // 還沒開始
            } else if (charProgress >= 1) {
                // 繪製完成的字符
                this.ctx.globalCompositeOperation = 'source-over';
                for (let strokeIdx = 0; strokeIdx < strokes.length; strokeIdx++) {
                    const stroke = strokes[strokeIdx];
                    this.drawStroke(
                        startX + stroke[0].x,
                        startY + stroke[0].y,
                        startX + stroke[1].x,
                        startY + stroke[1].y,
                        1
                    );
                }
            } else {
                allComplete = false;
                // 計算當前筆畫
                const strokeIndex = Math.floor(charProgress * strokes.length);
                
                // 繪製已完成的筆畫
                for (let i = 0; i < strokeIndex; i++) {
                    const stroke = strokes[i];
                    this.drawStroke(
                        startX + stroke[0].x,
                        startY + stroke[0].y,
                        startX + stroke[1].x,
                        startY + stroke[1].y,
                        1
                    );
                }
                
                // 繪製當前進行中的筆畫
                if (strokeIndex < strokes.length) {
                    const stroke = strokes[strokeIndex];
                    const strokeProgress = (charProgress * strokes.length) % 1;
                    this.drawStroke(
                        startX + stroke[0].x,
                        startY + stroke[0].y,
                        startX + stroke[1].x,
                        startY + stroke[1].y,
                        strokeProgress
                    );
                }
            }
        }
        
        this.animationTime += 16; // 60fps
        
        // 如果還沒完成，繼續動畫
        if (!allComplete) {
            requestAnimationFrame(() => this.animate());
        } else {
            // 動畫完成後等待一段時間再清空
            setTimeout(() => {
                this.isAnimating = false;
            }, 3000);
        }
    }
    
    // 開始動畫
    startAnimation() {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        this.animationTime = 0;
        
        // 清空 Canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.animate();
    }
}

// 初始化頁面加載時的動畫
document.addEventListener('DOMContentLoaded', () => {
    const brush = new BrushAnimation('brushCanvas');
    
    // 添加滑鼠進入效果
    document.querySelector('.canvas-container').addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 50px rgba(100, 255, 218, 0.5), inset 0 0 30px rgba(100, 255, 218, 0.2)';
    });
    
    document.querySelector('.canvas-container').addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 0 30px rgba(100, 255, 218, 0.3), inset 0 0 30px rgba(100, 255, 218, 0.1)';
    });
});
